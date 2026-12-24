/* ---------- fewer surface programs ----------
   Every different program costs a first visitor 70 to 300 ms, so surfaces that end in the same picture should share one. The library makes a new program for each
   combination of switches, also where a switch changes nothing:
   - seen from one side or from both: which sides are drawn is a setting of the card. A program that can turn the normal of a back face over gives the same picture on a
     surface whose back faces are never drawn. So all ask for the two-sided one (the inside-out kind, side 1, turns every normal and stays apart);
   - solid or see-through: the only difference is that a solid one writes 1 as its own transparency. Nobody reads that: solid things are not blended, and the last
     picture pass (19_post.js) writes 1 everywhere;
   - with a picture or without: a plain surface gets one white dot for a picture;
   - shadows: the side, and a picture without cut-outs, change nothing in a depth map;
   - with colours at the corners or without: on a plain surface a number (uVc, 03b_surfaces.js) says whether they count;
   - see-through and two-sided: drawn back, then front, with a program for each, asked for anew every frame. Panes are flat, so one pass shows the same.
   How: when it puts a program together (getParameters, r170) the library reads precision once, then the rest, then side twice. Only those readings get the shared answer. */
const WHITE1=new THREE.DataTexture(new Uint8Array([255,255,255,255]),1,1);WHITE1.needsUpdate=true;WHITE1.userData.live=1;
/* PLAIN.f: the few lines all plain lit surfaces share (03b_surfaces.js). WHITEI: one white tint for every copy of an instanced shape that has no tints of its own */
const PLAIN={f:null,u:{uBr:{value:0},uLg:{value:[0,1,2,3,4,5].map(()=>new THREE.Vector3())},uDl:{value:new THREE.Vector4()}}},WHITEI=new THREE.InstancedBufferAttribute(new Float32Array([1,1,1]),3,false,1e6);
/* the same number for things that shine by themselves (screens, lit panels, lamps): without it a shape that has no colours at its corners reads them as nought and is black */
const BASICV=function(s){s.uniforms.uVc={value:this._vc?1:0};s.vertexShader='uniform float uVc;\n'+s.vertexShader.replace('#include <color_vertex>',THREE.ShaderChunk.color_vertex.replace('vColor *= color;','if(uVc>.5)vColor*=color;'))};
{const P=THREE.Material.prototype,D=THREE.MeshDepthMaterial.prototype,own=(m,k)=>Object.prototype.hasOwnProperty.call(m,k),plain=/^Mesh(Standard|Physical|Basic)Material$/;let ask=0;
 Object.defineProperty(P,'precision',{configurable:true,get(){ask=2;if(!own(this,'onBeforeCompile')&&plain.test(this.type)){if(!this.map)this.map=WHITE1;if(this.emissiveMap!==undefined){if(!this.emissiveMap)this.emissiveMap=WHITE1;/* also those that glow in a picture, and copies of others: they are as plain */if(PLAIN.f){this.onBeforeCompile=PLAIN.f;this.customProgramCacheKey=()=>'plain'}}else if(this.isMeshBasicMaterial){this.onBeforeCompile=BASICV;this.customProgramCacheKey=()=>'plainb'}this._pl=true}return this._pr},set(v){this._pr=v}});
 Object.defineProperty(P,'side',{configurable:true,get(){if(!ask)return this._sd;ask--;return this._sd===1&&!this.isMeshDepthMaterial?1:2},set(v){this._sd=v}});
 Object.defineProperty(P,'transparent',{configurable:true,get(){return ask?true:this._tr},set(v){this._tr=v}});
 Object.defineProperty(P,'vertexColors',{configurable:true,get(){return ask&&this._pl?true:this._vc},set(v){this._vc=v}});
 Object.defineProperty(P,'forceSinglePass',{configurable:true,get(){return true},set(){}});
 Object.defineProperty(D,'map',{configurable:true,get(){return ask&&!(this.alphaTest>0)&&!own(this,'onBeforeCompile')?null:this._mp},set(v){this._mp=v}});
{const I=THREE.InstancedMesh.prototype,bare=m=>m&&(m._pl||plain.test(m.type)&&!own(m,'onBeforeCompile'));
  Object.defineProperty(I,'instanceColor',{configurable:true,get(){return this._ic||(bare(this.material)?WHITEI:null)},set(v){this._ic=v===WHITEI?null:v}});
  I.setColorAt=function(i,c){(this._ic||(this._ic=new THREE.InstancedBufferAttribute(new Float32Array(this.instanceMatrix.count*3).fill(1),3))).setXYZ(i,c.r,c.g,c.b)}}
 const copy=P.copy;P.copy=function(s){copy.call(this,s);ask=0;return this}}
/* a colour of white for shapes that have none */
const whiteOn=g=>{if(!g.attributes.color)g.setAttribute('color',new THREE.BufferAttribute(new Uint8Array(g.attributes.position.count*3).fill(255),3,true));return g};


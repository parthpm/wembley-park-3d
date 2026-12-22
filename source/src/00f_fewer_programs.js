/* ---------- fewer surface programs ----------
   Every different program costs a first visitor 70 to 300 ms, so surfaces that end in the same picture should share one. The library makes a new program for each
   combination of switches, also where a switch changes nothing:
   - seen from one side or from both: which sides are drawn is a setting of the card. A program that can turn the normal of a back face over gives the same picture on a
     surface whose back faces are never drawn. So all ask for the two-sided one (the inside-out kind, side 1, turns every normal and stays apart);
   - solid or see-through: the only difference is that a solid one writes 1 as its own transparency. Nobody reads that: solid things are not blended, and the last
     picture pass (19_post.js) writes 1 everywhere;
   - with a picture or without: a plain surface gets one white dot for a picture;
   - shadows: the side, and a picture without cut-outs, change nothing in a depth map;
   - see-through and two-sided: drawn back, then front, with a program for each, asked for anew every frame. Panes are flat, so one pass shows the same.
   How: when it puts a program together (getParameters, r170) the library reads precision once, then the rest, then side twice. Only those readings get the shared answer. */
const WHITE1=new THREE.DataTexture(new Uint8Array([255,255,255,255]),1,1);WHITE1.needsUpdate=true;WHITE1.userData.live=1;
{const P=THREE.Material.prototype,D=THREE.MeshDepthMaterial.prototype,own=(m,k)=>Object.prototype.hasOwnProperty.call(m,k),plain=/^Mesh(Standard|Physical|Basic)Material$/;let ask=0;
 Object.defineProperty(P,'precision',{configurable:true,get(){ask=2;if(!own(this,'onBeforeCompile')&&plain.test(this.type)){if(!this.map)this.map=WHITE1;if(this.emissiveMap===null)this.emissiveMap=WHITE1}return this._pr},set(v){this._pr=v}});
 Object.defineProperty(P,'side',{configurable:true,get(){if(!ask)return this._sd;ask--;return this._sd===1&&!this.isMeshDepthMaterial?1:2},set(v){this._sd=v}});
 Object.defineProperty(P,'transparent',{configurable:true,get(){return ask?true:this._tr},set(v){this._tr=v}});
 Object.defineProperty(P,'forceSinglePass',{configurable:true,get(){return true},set(){}});
 Object.defineProperty(D,'map',{configurable:true,get(){return ask&&!(this.alphaTest>0)&&!own(this,'onBeforeCompile')?null:this._mp},set(v){this._mp=v}});
 const copy=P.copy;P.copy=function(s){copy.call(this,s);ask=0;return this}}


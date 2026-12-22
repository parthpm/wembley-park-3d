/* ---------- fewer surface programs ----------
   Every different program costs a first visitor 70 to 300 ms, so surfaces that end in the same picture should share one. The library makes a new program for each
   combination of switches, also where a switch changes nothing:
   - seen from one side or from both: which sides are drawn is a setting of the card. A program that can turn the normal of a back face over gives the same picture on a
     surface whose back faces are never drawn. So all ask for the two-sided one (the inside-out kind, side 1, turns every normal and stays apart);
   - shadows: the side, and a picture without cut-outs, change nothing in a depth map;
   - see-through and two-sided: drawn back, then front, with a program for each, asked for anew every frame. Panes are flat, so one pass shows the same.
   How: when it puts a program together (getParameters, r170) the library reads precision once and then side twice. Only those two readings get the shared answer. */
{const P=THREE.Material.prototype,D=THREE.MeshDepthMaterial.prototype;let ask=0;
 Object.defineProperty(P,'precision',{configurable:true,get(){ask=2;return this._pr},set(v){this._pr=v}});
 Object.defineProperty(P,'side',{configurable:true,get(){if(!ask)return this._sd;ask--;return this._sd===1&&!this.isMeshDepthMaterial?1:2},set(v){this._sd=v}});
 Object.defineProperty(P,'forceSinglePass',{configurable:true,get(){return true},set(){}});
 Object.defineProperty(D,'map',{configurable:true,get(){return ask&&!(this.alphaTest>0)&&!Object.hasOwn(this,'onBeforeCompile')?null:this._mp},set(v){this._mp=v}});
 const copy=P.copy;P.copy=function(s){copy.call(this,s);ask=0;return this}}


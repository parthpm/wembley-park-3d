if(LSC&&Q.has('shot')){const{actor,scene,at,R}=LSC;
 const s=scene('test',{x:-20,n:560,r:0,when:()=>SCN.only==='test'});
 const a=actor(s,{a:AX.Male_Adult_06,sc:1}),b=actor(s,{a:AX.Female_Adult_08,sc:1});s.A=[a,b];
 a.script=function*(a){at(a,-20,560,0);yield 1;yield a.go(-14,560);yield 1;yield a.face(Math.PI/2);yield .8;yield a.play('wv1');yield a.play('ci');a.rest('i1');yield 1;yield a.go(-14,566,{g:'rn'});yield 1;yield 3};
 b.script=function*(b){at(b,-20,563,0);yield .5;yield b.go(-15,563);b.watch(a);yield b.to(a.x,a.n);yield b.play('ph2');b.hand(1,2,.45,1.35,.18,.6,{d:[1,.2,0],n:[0,-1,0]});yield 2;b.drop();yield b.play('sb')};}

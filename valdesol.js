// Valdesol, pueblo de rio: arte (1 casilla = 32 px, se pinta a x2), mapa y personajes
const VALDESOL=(()=>{
let g;
let s=7;const az=n=>(s=(s*16807)%2147483647)%n;
const r=(x,y,w,h,c)=>{g.fillStyle=c;g.fillRect(x,y,w,h)};
const ov=(cx,cy,rx,ry,c)=>{g.fillStyle=c;for(let y=-ry;y<=ry;y++){const w=Math.round(rx*Math.sqrt(1-(y/(ry+.5))**2));g.fillRect(cx-w,cy+y,w*2,1)}};
const poly=(p,c)=>{ // relleno sin suavizado
 g.fillStyle=c;const ys=p.map(q=>q[1]);for(let y=Math.min(...ys);y<Math.max(...ys);y++){const x=[];p.forEach((a,i)=>{const b=p[(i+1)%p.length];if((a[1]<=y+.5)!=(b[1]<=y+.5))x.push(a[0]+(y+.5-a[1])/(b[1]-a[1])*(b[0]-a[0]))});x.sort((a,b)=>a-b);for(let i=0;i<x.length;i+=2)g.fillRect(Math.round(x[i]),y,Math.round(x[i+1])-Math.round(x[i]),1)}};
const SOMBRA='rgba(32,72,66,.30)';

// arbol: tres copas escalonadas
function arbol(x,b){
 ov(x+8,b-2,18,7,SOMBRA);
 r(x-5,b-16,10,15,'#4a3128');r(x-4,b-16,8,14,'#8a5c3a');r(x-4,b-16,3,14,'#b98254');r(x+2,b-16,2,14,'#64402c');r(x-7,b-3,14,3,'#4a3128');
 for(const[dy,rx,ry]of[[-20,16,11],[-30,14,11],[-40,11,10]]){const y=b+dy;
  ov(x,y+2,rx+1,ry+1,'#183c3c');ov(x,y+1,rx,ry,'#235e4c');ov(x-1,y-2,rx-1,ry-2,'#2f7a58');ov(x-3,y-4,rx-5,ry-4,'#4ca866');ov(x-5,y-6,rx-9,ry-6,'#82cc74');r(x-rx+7,y-ry+2,4,2,'#c4ec96');
  for(let i=-rx+3;i<rx-2;i+=5)r(x+i,y+ry-2,3,3,'#183c3c')}}

function casa(x,y,T){ // 112 x 100; T = colores del tejado [contorno, luz, medio, sombra, oscuro, cumbrera]
 poly([[x+104,y+56],[x+126,y+70],[x+126,y+108],[x+104,y+100]],SOMBRA);r(x+10,y+98,102,8,SOMBRA);
 // faldon trasero del tejado: se ve desde arriba
 poly([[x+12,y+10],[x+22,y+1],[x+90,y+1],[x+100,y+10]],T[0]);poly([[x+14,y+10],[x+23,y+2],[x+89,y+2],[x+98,y+10]],T[1]);
 for(let i=28;i<90;i+=9)r(x+i,y+3,1,6,T[2]);
 // chimenea
 r(x+78,y,16,24,'#5d4650');r(x+79,y+1,14,22,'#b59a94');r(x+79,y+1,5,22,'#cdb6ae');r(x+76,y-2,20,6,'#5d4650');r(x+77,y-1,18,4,'#d8c4bc');
 // fachada
 r(x+6,y+52,100,48,'#6b4634');r(x+7,y+52,98,47,'#f4e3bd');r(x+84,y+52,21,47,'#e2cb9e');
 r(x+7,y+90,98,9,'#a9989c');r(x+7,y+90,98,2,'#c9babb');for(let i=14;i<104;i+=16)r(x+i,y+92,1,7,'#8a7880');
 r(x+7,y+52,98,9,'#c9a67c');r(x+7,y+61,98,4,SOMBRA); // sombra del alero
 for(const i of[7,101])r(x+i,y+52,4,38,'#9a6a46');
 // puerta
 r(x+48,y+72,16,27,'#4a2f28');r(x+50,y+74,12,25,'#a4663e');r(x+50,y+74,5,25,'#bd7c4a');r(x+50,y+80,12,1,'#7d4a30');r(x+50,y+90,12,1,'#7d4a30');r(x+59,y+86,2,2,'#ffd966');
 r(x+46,y+99,20,4,'#8a7880');r(x+47,y+99,18,2,'#d4c8c6');
 // ventanas pequenas con contraventanas y jardinera
 for(const i of[20,78]){r(x+i,y+72,15,15,'#6b4634');r(x+i+2,y+74,11,11,'#7cc4e4');r(x+i+2,y+74,11,4,'#b8e6f6');r(x+i+7,y+74,1,11,'#fff6e0');r(x+i+2,y+79,11,1,'#fff6e0');
  for(const d of[-5,15]){r(x+i+d,y+72,5,15,'#4a2f28');r(x+i+d+1,y+73,3,13,T[3]);r(x+i+d+1,y+76,3,1,T[0]);r(x+i+d+1,y+81,3,1,T[0])}
  r(x+i-1,y+87,17,5,'#6b4634');r(x+i,y+88,15,3,'#bd7c4a');for(let k=1;k<13;k+=4){r(x+i+k,y+84,3,3,'#4f9a58');r(x+i+k+1,y+83,2,2,'#f58ca0')}}
 // piedras del zocalo
 for(let i=9;i<102;i+=11)if(i<44||i>60){r(x+i,y+93,8,3,'#c9babb');r(x+i+4,y+96,8,2,'#8a7880')}
 // tejado a franjas
 poly([[x-2,y+58],[x+14,y+10],[x+98,y+10],[x+114,y+58]],T[0]);
 const L=k=>x+14-16*k/46,R=k=>x+98+16*k/46;
 for(let k=0;k<45;k++){const f=k%9,a=Math.round(L(k))+2,b=Math.round(R(k))-2;
  r(a,y+11+k,b-a,1,f==0?T[1]:f<6?T[2]:f<8?T[3]:T[4]);r(b-14,y+11+k,14,1,f<6?T[3]:T[4])}
 r(x+12,y+7,88,6,T[0]);r(x+13,y+8,86,3,T[5]);
 for(let k=1;k<45;k+=9){const a=Math.round(L(k))+4,b=Math.round(R(k))-4;for(let i=a+(k%2?4:0);i<b;i+=9)r(i,y+11+k,1,7,T[4])}
 r(x-2,y+56,116,4,T[0]);r(x,y+56,112,1,T[1]);
 // porche: tejadillo sobre la puerta
 r(x+43,y+69,26,4,SOMBRA);
 poly([[x+40,y+70],[x+45,y+60],[x+67,y+60],[x+72,y+70]],T[0]);poly([[x+42,y+69],[x+46,y+61],[x+66,y+61],[x+70,y+69]],T[2]);r(x+46,y+61,20,2,T[1]);r(x+40,y+69,32,3,T[4]);r(x+40,y+69,32,1,T[1]);
 // buhardilla
 poly([[x+38,y+36],[x+56,y+18],[x+74,y+36]],T[0]);r(x+42,y+34,28,18,'#6b4634');r(x+43,y+34,26,17,'#f4e3bd');
 r(x+49,y+37,14,12,'#6b4634');r(x+50,y+38,12,10,'#7cc4e4');r(x+50,y+38,12,4,'#b8e6f6');r(x+55,y+38,2,10,'#fff6e0');
 poly([[x+36,y+37],[x+56,y+18],[x+76,y+37],[x+71,y+37],[x+56,y+24],[x+41,y+37]],T[1])}

function valla(x,y,n){for(let i=0;i<n;i++){const px=x+i*16;r(px+2,y+14,15,4,SOMBRA);
 r(px,y+5,16,3,'#8c7a86');r(px,y+5,16,2,'#fbf6ee');r(px,y+10,16,3,'#8c7a86');r(px,y+10,16,2,'#e4dbd6');
 r(px+2,y,6,16,'#8c7a86');r(px+3,y+1,4,14,'#fbf6ee');r(px+5,y+1,2,14,'#dcd2d0')}}
function cartel(x,y){const S=SOMBRA,M='#3a2418',caja=(x,y,w,h,c,o=M)=>{r(x+1,y,w-2,h,o);r(x,y+1,w,h-2,o);r(x+1,y+1,w-2,h-2,c)};
 g.save();g.translate(x,y);ov(18,31,15,3,S);
 for(const x of[7,25]){caja(x,18,5,14,'#8a5c3a');r(x+1,19,1,12,'#b98254')}
 caja(2,5,32,18,'#c9925c');r(3,6,30,2,'#e4b47c');r(3,20,30,2,'#a9744a');for(const y of[11,16])r(3,y,30,1,'#a9744a');
 caja(0,1,36,6,'#d2503c');r(2,2,32,1,'#f08068');r(1,5,34,1,'#9c3228');
 for(const[x,y,w]of[[8,10,20],[10,14,16],[8,18,12]]){r(x,y,w,2,M)}r(24,18,4,2,M);r(27,17,2,4,M);
 for(const x of[4,30]){r(x,9,2,2,'#f6e6b4');r(x,19,2,2,'#f6e6b4')}
 g.restore()}

// personas de frente: media figura espejada; cabeza y cuerpo se combinan
const CARA=['...oaaappppp','...oappeeppp','...oappweppp','...sqppeeppp','....sqkkpppp','....sqpppppm','.....ssqpppp','.......sssss'];
const CABEZA={
 gorra:['............','............','.......HHHHH','.....HHhhhww','....Hhhhhwww','....Hhhhhwww','....Hhhhhhhh','...HHHHHHHHH','...HiiiiiiiH','...oaHHHHHHH'],
 corto:['............','............','............','.......ooooo','.....ooaccaa','....oaccaaaa','....oaaaaaaa','...oaaaaaaaa','...oaaaapaaa','...oaaappapp'],
 mono:['........oooo','.......oacca','.......oaaaa','......oooooo','.....oaccaaa','....oaccaaaa','....oaaaaaaa','...oaaaaaaap','...oaaaaappp','...oaaappppp'],
 largo:['............','............','.......ooooo','.....ooaccaa','....oaccaaaa','...oaccaaaaa','...oaaaaaaaa','...oaaaaaaap','...oaaaaappp','...oaaappppp']};
const CUERPO={
 chandal:['......jJJqqq','.....jJJJLLW','....jJJjJJJW','....jJJjJJJW','...jJJjJJJJW','...jJKjKKKKW','...sppjKKKKK','....ss.Nnnnn','......NnwnnN','......NnwnN.','.......NwnN.','.......NwnN.','......TuuuuT','.....TuuuuuT','.....TTTTTTT'],
 bata:['......jJJqqq','.....jJJJRRR','....jJJjJJRr','....jJJjJJJK','...jJJjJJJJK','...jJKjJJJJK','...sppjJJJJK','....ssjJJJJK','......jJJJJK','......jKKKKK','.......NnnN.','.......NnnN.','......TuuuuT','.....TuuuuuT','.....TTTTTTT'],
 falda:['......jJJqqq','.....jJJJLLL','....jJJjJJJJ','....jJJjJJJJ','...jJJjJJJJJ','...jpKjKKKKK','...sppjNNNNN','.....jNnnnnn','....jNnnnnnn','....NNNNNNNN','.......sppq.','.......sppq.','......TuuuuT','.....TuuuuuT','.....TTTTTTT']};
const BASE={o:'#4a2a22',a:'#7a4a30',c:'#a06a40',s:'#8a4a3c',p:'#ffd9b4',q:'#eaab8a',e:'#33222a',w:'#ffffff',k:'#f59a8a',m:'#b8605a',T:'#4a3a44',t:'#8a5a3c',u:'#f4eee8',W:'#ffffff'};
const GENTE={
 chico:['gorra','chandal',{H:'#7a2e34',h:'#e0604c',i:'#b84438',j:'#28405e',J:'#4a7ab8',K:'#386094',L:'#72a4d8',N:'#262a38',n:'#464c62'}],
 mama:['largo','falda',{o:'#4a241c',a:'#8a4030',c:'#b86048',j:'#8a3a5a',J:'#e07898',K:'#c05c7c',L:'#f4a0b8',N:'#3a4466',n:'#56648c',u:'#f4eee8'}],
 ione:['mono','bata',{j:'#7c8a9a',J:'#f6f4ee',K:'#d4d8de',R:'#4a8a7a',r:'#35685c',N:'#34405a',n:'#54668a',u:'#6b4634'},'gafas'],
 remedios:['mono','falda',{o:'#77767e',a:'#cfcdd2',c:'#f4f2f4',j:'#5a3a68',J:'#9a70a8',K:'#7a548a',L:'#bc94c6',N:'#4e3a58',n:'#6e5480',u:'#8a5a3c'},'gafas'],
 marta:['largo','falda',{o:'#1e1a26',a:'#3a3248',c:'#5c5070',j:'#2c5a3a',J:'#5aa060',K:'#43804c',L:'#80c47e',N:'#3a3c5a',n:'#5a5e86',u:'#e0604c'}],
 hortelana:['largo','falda',{o:'#5a2e18',a:'#9a5228',c:'#c4743c',j:'#8a6a24',J:'#e0b040',K:'#c09430',L:'#f4d070',N:'#4a5a34',n:'#6c7e4c',u:'#f4eee8'}],
 nino:['corto','chandal',{o:'#1e1a26',a:'#34304a',c:'#565070',j:'#1f5a5a',J:'#3aa8a0',K:'#2c8884',L:'#6cd0c4',N:'#4a3a2e',n:'#6e5a46'},'peque'],
  tendera:['largo','falda',{o:'#1e1a26',a:'#3a2a30',c:'#6a4a50',j:'#7a4a1e',J:'#eeb044',K:'#b07420',L:'#ffd470',N:'#3a4466',n:'#56648c',u:'#f4eee8'}],
 cuidadora:['mono','falda',{o:'#5a2a22',a:'#a8503c',c:'#d8785c',j:'#2c5a5a',J:'#58a8a0',K:'#44898a',L:'#8cd0c4',N:'#3a3c5a',n:'#5a5e86',u:'#f4eee8'}],
 anciano:['corto','chandal',{o:'#8a8890',a:'#d4d2d8',c:'#f6f4f6',j:'#4a3a2e',J:'#8a7058',K:'#705a46',L:'#a89078',N:'#3a3a42',n:'#585864'},'gafas'],
 quique:['corto','chandal',{o:'#6a3a1e',a:'#b86a2c',c:'#e0984a',j:'#8a5a1e',J:'#f0b040',K:'#cc8c2c',L:'#ffd470',N:'#2e4a40',n:'#4a7260'},'peque']};
function volumen(c){const k=c.getContext('2d'),W=c.width,H=c.height,im=k.getImageData(0,0,W,H),o=new Uint8ClampedArray(im.data);
 const hay=(x,y)=>x>=0&&y>=0&&x<W&&y<H&&o[(y*W+x)*4+3]>0;
 for(let y=0;y<H;y++)for(let x=0;x<W;x++){const i=(y*W+x)*4;
  if(!hay(x,y)){if(hay(x-1,y)||hay(x+1,y)||hay(x,y-1)||hay(x,y+1))im.data.set([48,30,44,255],i);continue}
  const f=!hay(x+1,y)||!hay(x+2,y)?.68:!hay(x+4,y)?.84:!hay(x-1,y)||!hay(x,y-1)?1.2:!hay(x-3,y)?1.1:1;
  for(let j=0;j<3;j++)im.data[i+j]=o[i+j]*f}
 k.putImageData(im,0,0);return c}
// cuerpo alargado (torso y piernas) y cabeza algo mas estrecha
const alto=cue=>cue.flatMap((f,i)=>[1,3,8,9,10,11].includes(i)?[f,f]:[f]);
const fino=cab=>cab.map(f=>'.'+f.slice(0,5)+f.slice(6));
function persona(id){const[cab,cue,col,extra]=GENTE[id],P={...BASE,...col};
 let filas=[...fino(CABEZA[cab]),...fino(CARA),...alto(CUERPO[cue])];if(extra=='peque')filas=filas.filter((_,i)=>![22,30,34].includes(i));
 const c=document.createElement('canvas');c.width=28;c.height=filas.length;const k=c.getContext('2d');
 const p=(x,y,w,h,v)=>{k.fillStyle=v;k.fillRect(x,y,w,h)};
 if(cab=='largo'){p(4,10,20,13,P.o);p(5,10,18,12,P.a)}
 filas.forEach((f,y)=>[...f].forEach((ch,x)=>{if(P[ch]){p(x+2,y,1,1,P[ch]);p(25-x,y,1,1,P[ch])}}));
 if(extra=='gafas'){for(const x of[7,15]){p(x,10,6,1,'#4a3a44');p(x,14,6,1,'#4a3a44');p(x,10,1,5,'#4a3a44');p(x+5,10,1,5,'#4a3a44')}p(13,11,2,1,'#4a3a44')}
 return volumen(c)}

// ---------- personajes: espalda, lado y pasos ----------
const hoja=(w,h)=>{const c=document.createElement('canvas');c.width=w;c.height=h;c.pix=true;return c};
const sprite=(w,h,fn)=>{const c=hoja(w,h),a=g;g=c.getContext('2d');fn();g=a;return c};
function espalda(){const P={...BASE,...GENTE.chico[2]};
 const cab=CABEZA.gorra.map(f=>f.replace(/[wi]/g,'h')),cara=CARA.map((f,i)=>i<7?f.replace(/[pewqkm]/g,'a'):f),
  cue=CUERPO.chandal.map((f,i)=>i<7?f.replace(/[Wq]/g,'J'):f);
 return volumen(sprite(28,39,()=>[...fino(cab),...fino(cara),...alto(cue)].forEach((f,y)=>[...f].forEach((ch,x)=>{if(P[ch]){r(x+2,y,1,1,P[ch]);r(25-x,y,1,1,P[ch])}}))))}
// pasos de frente y de espaldas: la pierna sube, el cuerpo rebota y los brazos van al contrario
function paso(base,lado,corre,quieto){
 const c=hoja(28,41),k=c.getContext('2d'),sube=corre?4:2,bota=corre?2:1;
 const trozo=(x,y,w,h,dx,dy)=>k.drawImage(base,x,y,w,h,dx,dy,w,h);
 for(const i of[0,1])trozo(i*14,32,14,7,i*14,34-(i==lado?sube:0));
 const y0=2-bota;
 trozo(0,0,28,25,0,y0);trozo(9,25,10,9,9,25+y0);
 for(const i of quieto?[0]:[0,1]){const x=i?19:3,delante=i!=lado,d=delante?(corre?-3:-1):1;
  trozo(x,19,6,corre&&delante?8:11,x+(corre&&delante?(i?-1:1):0),19+y0+d)}
 if(quieto)trozo(16,25,12,10,16,25+y0);
 return c}
// de lado, mirando a la derecha. p: 0 quieto, 1 y 2 zancadas, 3 en el aire
function perfil(p,corre,luz){const P={...BASE,...GENTE.chico[2]};
 return volumen(sprite(28,41,()=>{
  const dx=corre?2:0,y=corre?(p==3?0:2):p?1:2;
  const miembro=(a,b,c,w,col)=>{for(const[q,z]of[[a,b],[b,c]]){const n=14;for(let i=0;i<=n;i++)r(Math.round(q[0]+(z[0]-q[0])*i/n-w/2),Math.round(q[1]+(z[1]-q[1])*i/n),w,2,col)}};
  const zapa=([x,y])=>{r(x-3,y,8,3,P.T);r(x-2,y,6,2,P.u)};
  const hip=[13+dx/2,28+y],sh=[13+dx,21+y];
  // [rodilla, pie] de cada pierna y [codo, mano] de cada brazo
  const PIERNA=corre?{1:[[[18,32],[21,35]],[[9,34],[4,33]]],3:[[[17,31],[15,37]],[[11,32],[7,33]]]}:{0:[[[13,33],[13,37]],[[13,33],[13,37]]],1:[[[16,33],[19,37]],[[11,33],[7,36]]]};
  const BRAZO=corre?{1:[[[8,24],[10,21]],[[19,25],[22,22]]],3:[[[10,26],[14,26]],[[17,26],[20,23]]]}:{0:[[[13,26],[13,31]],[[13,26],[13,31]]],1:[[[11,25],[8,29]],[[16,25],[19,28]]]};
  const k=p==2?1:p,cambia=p==2,[cerca,lejos]=[PIERNA[k][cambia?1:0],PIERNA[k][cambia?0:1]],[bc,bl]=[BRAZO[k][cambia?1:0],BRAZO[k][cambia?0:1]];
  const brazo=([codo,mano],col)=>{const c=[codo[0]+dx,codo[1]+y-2],m=[mano[0]+dx,mano[1]+y-2];miembro(sh,c,m,5,P.j);miembro(sh,c,m,3,col);r(m[0]-1,m[1],3,3,P.q)};
  const pierna=([rod,pie],col)=>{miembro(hip,rod,pie,6,col);zapa(pie)};
  brazo(bl,P.K);pierna(lejos,'#1a1c26');
  r(8+dx,19+y,11,12,P.j);r(9+dx,20+y,9,10,P.J);r(17+dx,20+y,1,10,P.W);r(9+dx,29+y,10,2,P.K);
  pierna(cerca,P.N);
  const X=dx,Y=y;
  r(8+X,9+Y,12,9,P.s);r(9+X,9+Y,10,8,P.p);r(20+X,13+Y,1,2,P.s);r(19+X,13+Y,1,2,P.p);r(7+X,9+Y,6,8,P.o);r(8+X,9+Y,5,7,P.a);r(13+X,9+Y,2,3,P.a);r(12+X,13+Y,2,3,P.q);
  r(16+X,11+Y,2,3,P.e);r(17+X,11+Y,1,1,P.w);r(17+X,15+Y,2,1,P.m);
  r(10+X,2+Y,8,1,P.H);r(8+X,3+Y,12,6,P.H);r(9+X,3+Y,10,5,P.h);r(14+X,3+Y,5,3,P.w);r(7+X,8+Y,17,2,P.H);r(19+X,8+Y,4,1,P.i);
  if(!luz){brazo(bc,P.J);return}
  // un solo brazo, doblado hacia delante, con una linterna pequeña
  const ax=11+dx,ay=20+y;
  r(ax,ay,5,7,P.j);r(ax+1,ay,3,6,P.J);
  r(ax+1,ay+3,10,4,P.j);r(ax+1,ay+4,9,2,P.J);
  r(ax+10,ay+4,2,2,P.q);
  r(ax+12,ay+4,1,2,'#c8443c');r(ax+13,ay+3,1,4,'#b8c0ca');r(ax+14,ay+3,1,4,luz)}))}
// con la linterna en la mano: el mismo chico con el brazo derecho rehecho (no se balancea)
function conLuz(luz){const P={...BASE,...GENTE.chico[2]},O='#301e2c';
 const mano=(base,de_frente)=>{const c=hoja(28,41),k=c.getContext('2d'),p=(x,y,w,h,v)=>{k.fillStyle=v;k.fillRect(x,y,w,h)};
  k.drawImage(base,0,0);k.clearRect(19,21,9,10);
  if(de_frente){p(19,21,4,6,O);p(19,21,3,5,P.J);p(17,25,5,4,O);p(18,25,3,3,P.K);
   p(17,27,4,3,O);p(18,27,2,2,P.p);p(16,29,6,5,O);p(17,29,4,4,'#b8c0ca');p(18,30,2,2,luz)}
  else{p(19,21,4,7,O);p(19,21,3,6,P.J);p(21,25,4,3,O);p(21,25,3,2,P.p);p(22,21,3,5,O);p(23,23,1,2,'#c8443c');p(23,22,1,1,'#b8c0ca');p(23,21,1,1,luz)}
  return c};
 const f=mano(frente,1),e=mano(dorso),q=perfil(0,0,luz);
 const ci=b=>[paso(b,0,0,1),b,paso(b,1,0,1),b],ca=b=>[paso(b,0,1,1),enAire(b),paso(b,1,1,1),enAire(b)];
 return{frente:ci(f),espalda:ci(e),lado:[perfil(1,0,luz),q,perfil(2,0,luz),q],
  corre_frente:ca(f),corre_espalda:ca(e),corre_lado:[perfil(1,1,luz),perfil(3,1,luz),perfil(2,1,luz),perfil(3,1,luz)]}}
const frente=persona('chico'),dorso=espalda(),quieto=perfil(0);
// en el aire: los dos pies recogidos
const enAire=b=>{const c=hoja(28,41),k=c.getContext('2d');k.drawImage(b,0,34,28,5,0,32,28,5);k.drawImage(b,0,0,28,34,0,0,28,34);return c};
const ciclo=b=>[paso(b,0),b,paso(b,1),b],carrera=b=>[paso(b,0,1),enAire(b),paso(b,1,1),enAire(b)];
const chico={frente:ciclo(frente),espalda:ciclo(dorso),lado:[perfil(1),quieto,perfil(2),quieto],
 corre_frente:carrera(frente),corre_espalda:carrera(dorso),corre_lado:[perfil(1,1),perfil(3,1),perfil(2,1),perfil(3,1)]};
const vecinos=Object.fromEntries(['ione','remedios','marta','quique','mama','hortelana','nino','anciano','cuidadora','tendera'].map(id=>[id,persona(id)]));

// ---------- edificios y objetos (cada uno: lienzo, x, fila donde apoya) ----------
const ROJO=['#7a2e34','#f08a58','#dd6346','#c44c40','#a03a3a','#f4a066'],AZUL=['#24456e','#7cc0ea','#4a96cc','#3a7cb4','#2c6094','#a0d8f4'],
 VERDE=['#27503c','#8cc86c','#5aa45a','#47894c','#356e40','#aede88'],OCRE=['#7a4a1e','#ffd470','#eeb044','#d49430','#b07420','#ffe296'];
const cosas=[],pon=(c,x,b)=>cosas.push([c,x,b]);
// casas del pueblo: la misma construccion que las de Faroluz, con chimenea
const CASA=(col,fila,T)=>{const O='#383850',bloque=(x,y,w,h,c,o=O)=>{r(x+1,y,w-2,h,o);r(x,y+1,w,h-2,o);r(x+1,y+1,w-2,h-2,c)};
 const[borde,claro,medio,sombra]=T==ROJO?['#803040','#f8a888','#d86050','#a84048']:T==AZUL?['#203860','#98d0f0','#5090d0','#3870b0']:T==VERDE?['#285038','#a8e098','#60a860','#408848']:['#7a4a1e','#ffd470','#eeb044','#d49430'];
 const a=sprite(56,50,()=>{r(5,46,50,4,SOMBRA);
  bloque(5,26,46,22,'#f0d078');for(let y=30;y<43;y+=3)for(let x=8+y%2;x<49;x+=3)r(x,y,1,1,'#d8a850');r(6,43,44,4,'#98b0c8');r(6,43,44,1,'#c8d8e8');
  bloque(1,1,54,30,medio,borde);r(3,2,50,2,claro);for(let y=7;y<28;y+=5){r(2,y,52,1,sombra);for(let x=4+(y%10?4:0);x<53;x+=8)r(x,y+1,1,4,sombra);r(2,y+1,52,1,claro+'88')}r(2,28,52,2,sombra);
  bloque(40,0,9,13,'#c8b8b0');r(39,0,11,3,O);
  for(const x of[10,37]){bloque(x,33,9,9,'#f8f0e0');r(x+2,35,5,5,'#7cc4e4');r(x+2,35,5,2,'#b8e6f6');r(x+4,35,1,5,'#f8f0e0');bloque(x-1,41,11,3,'#885030');for(let i=x+1;i<x+8;i+=3)r(i,40,2,2,i%2?'#e85060':'#f8d048')}
  r(22,33,12,2,borde);bloque(24,35,8,13,'#a86848');r(26,37,4,10,'#c08860');r(27,38,2,2,'#b8e6f6');r(29,42,1,2,'#f8e070');r(23,47,10,2,'#c8d8e8')});
 const c=hoja(112,100),x=c.getContext('2d');x.imageSmoothingEnabled=false;x.drawImage(a,0,0,112,100);pon(c,col*32+16-56,(fila+1)*32+2)};
function laboratorio(){ // 160 x 112, mismo estilo que las casas
 const T=['#1c3c48','#a8dce0','#5ca8b0','#43858f','#336670','#cfeef0'];
 poly([[154,56],[174,70],[174,108],[154,100]],SOMBRA);r(10,98,150,8,SOMBRA);
 // faldon trasero, cupula y antena
 poly([[14,12],[24,3],[136,3],[146,12]],T[0]);poly([[16,12],[25,4],[135,4],[144,12]],T[1]);
 // fachada
 r(8,52,144,50,'#6b4634');r(9,52,142,49,'#f4e3bd');r(130,52,21,49,'#e2cb9e');
 r(9,92,142,9,'#a9989c');r(9,92,142,2,'#c9babb');for(let i=16;i<148;i+=16)r(i,94,1,7,'#8a7880');
 r(9,52,142,9,'#c9a67c');r(9,61,142,4,SOMBRA);
 for(const i of[9,147])r(i,52,4,40,'#9a6a46');
 // puerta doble
 r(66,66,28,35,'#4a2f28');r(68,68,24,33,'#a4663e');r(68,68,8,33,'#bd7c4a');r(80,68,1,33,'#4a2f28');for(const i of[71,83]){r(i,72,6,9,'#4a2f28');r(i+1,73,4,7,'#b8e6f6')}r(77,86,2,3,'#ffd966');r(82,86,2,3,'#ffd966');
 // ventanas con jardinera
 for(const i of[16,40,100,124]){r(i+2,92,22,6,SOMBRA);r(i,66,20,20,'#6b4634');r(i+2,68,16,16,'#7cc4e4');r(i+2,68,16,6,'#b8e6f6');r(i+9,68,2,16,'#fff6e0');r(i+2,75,16,2,'#fff6e0');r(i+2,68,16,2,'#3a6a8c');r(i+2,68,2,16,'#3a6a8c');
  r(i-2,86,24,4,'#bd7c4a');r(i-2,90,24,6,'#6b4634');r(i-1,90,22,5,'#8a5a3c');for(let k=1;k<18;k+=5){r(i+k,84,3,3,'#4f9a58');r(i+k+1,83,2,2,'#f58ca0')}}
 // tejado a franjas
 poly([[0,58],[16,12],[144,12],[160,58]],T[0]);
 for(let k=0;k<43;k++){const f=k%9,a=Math.round(16-16*k/44)+2,b=Math.round(144+16*k/44)-2;
  r(a,13+k,b-a,1,f==0?T[1]:f<6?T[2]:f<8?T[3]:T[4]);r(b-14,13+k,14,1,f<6?T[3]:T[4])}
 r(14,9,132,6,T[0]);r(15,10,130,3,T[5]);r(0,56,160,4,T[0]);r(2,56,156,1,T[1]);
 // cupula y antena sobre el tejado
 for(let k=0;k<15;k++){const w=Math.round(19*Math.sqrt(1-(14-k)*(14-k)/225));r(34-w,3+k,w*2,1,'#3d5a70');if(k)r(35-w,3+k,w*2-2,1,k<6?'#eef8fc':'#cfe4ee')}
 r(32,1,5,17,'#3d5a70');r(33,2,3,15,'#6f94aa');
 r(122,0,2,14,'#5d6470');ov(123,3,8,4,'#5d6470');ov(123,2,6,3,'#eef2f6');
 r(15,16,39,4,'#3d5a70');r(17,16,35,2,'#a8c8d8');
 // porche con rotulo
 r(56,69,48,6,SOMBRA);for(const i of[58,99]){r(i,64,4,40,'#6b4634');r(i+1,64,2,39,'#c9925c')}
 r(56,101,48,4,'#d4c8c6');r(56,105,48,3,'#8a7880');
 poly([[54,66],[62,50],[98,50],[106,66]],T[0]);poly([[56,65],[63,51],[97,51],[104,65]],T[2]);r(63,51,34,2,T[1]);r(54,65,52,4,T[4]);r(54,65,52,1,T[1]);
 r(68,54,24,9,'#6b4634');r(69,55,22,7,'#fff6e0');r(78,56,4,5,'#43858f');r(76,58,8,1,'#43858f')}
pon((()=>{const O='#383850',b=(x,y,w,h,c,o=O)=>{r(x+1,y,w-2,h,o);r(x,y+1,w,h-2,o);r(x+1,y+1,w-2,h-2,c)};
 const teja=(x,y,w,h)=>{b(x,y,w,h,'#60a0a0','#285058');r(x+2,y+1,w-4,2,'#a8d8d0');for(let j=y+6;j<y+h-2;j+=5){r(x+1,j,w-2,1,'#408080');for(let i=x+3+(j%10?4:0);i<x+w-3;i+=8)r(i,j+1,1,4,'#408080');r(x+1,j+1,w-2,1,'#a8d8d088')}r(x+1,y+h-2,w-2,2,'#408080')};
 const a=sprite(84,58,()=>{r(4,54,78,4,SOMBRA);
  // fachada de piedra clara
  b(3,34,74,22,'#e0d8d0');for(let y=39;y<51;y+=5){r(4,y,72,1,'#b8b0b0');for(let x=7+(y%10?5:0);x<75;x+=10)r(x,y-4,1,4,'#b8b0b0')}
  r(4,51,72,4,'#98b0c8');r(4,51,72,1,'#c8d8e8');
  teja(0,8,80,30);
  // cupula del observatorio y antena
  for(let k=0;k<12;k++){const w=Math.round(12*Math.sqrt(1-(11-k)*(11-k)/144));r(17-w-1,1+k,w*2+2,1,O);if(k)r(17-w,1+k,w*2,1,k<5?'#f8f8f8':'#c8d8e8')}
  r(16,2,3,11,O);r(17,3,1,9,'#7cc4e4');r(4,13,26,3,O);r(5,14,24,1,'#98b0c8');
  r(64,0,1,10,O);b(60,1,9,5,'#e8e8f0');
  // puerta doble y ventanas
  b(32,40,16,16,'#a86848');r(40,41,1,14,O);for(const x of[34,42])b(x,42,5,6,'#7cc4e4');r(38,50,1,2,'#f8e070');r(42,50,1,2,'#f8e070');
  b(30,35,20,6,'#f8f0d0');r(39,36,3,4,'#408080');r(37,38,7,1,'#408080');
  for(const x of[8,19,54,65]){b(x,41,9,9,'#f8f0e0');r(x+2,43,5,5,'#7cc4e4');r(x+2,43,5,2,'#b8e6f6');r(x+4,43,1,5,'#f8f0e0')}
  r(30,55,20,2,'#c8d8e8')});
 const c=hoja(168,116),x=c.getContext('2d');x.imageSmoothingEnabled=false;x.drawImage(a,0,0,168,116);return c})(),5*32,5*32+5);
CASA(2,9,AZUL);CASA(11,9,VERDE);CASA(3,18,ROJO);CASA(11,18,OCRE);
// roble de la plaza
pon(sprite(128,128,()=>{const O='#163c34',V=['#c0f890','#88e070','#58b858','#389048','#286838'];ov(72,116,48,11,SOMBRA);
 // tronco: un solo cuerpo que se ensancha en escalones hasta las raices
 {const filas=[[52,76,34],[50,104,6],[47,110,4],[43,114,4]];
  for(const[x,y,h]of filas)r(x-1,y-1,130-2*x,h+2,O);
  for(const[x,y,h]of filas){r(x,y,128-2*x,h,'#8a5c3a');r(x,y,6,h,'#a9744a');r(122-x,y,6,h,'#6b4634')}
  for(const[x,y,h]of[[60,90,14],[67,100,12],[55,106,9]])r(x,y,2,h,'#6b4634');
  r(56,116,2,3,O);r(70,116,2,3,O)}
 // copa: matas redondas, cada una con su contorno y su luz
 for(const[cx,cy,rx,ry]of[[30,66,26,21],[98,66,26,21],[64,74,34,19],[42,42,28,23],[86,42,28,23],[64,26,30,22],[64,52,30,22]]){
  for(let y=-ry-4;y<=ry+4;y++)for(let x=-rx-4;x<=rx+4;x++){
   const a=Math.atan2(y/ry,x/rx),q=Math.hypot(x/rx,y/ry),borde=1+.07*Math.abs(Math.sin(a*8));
   if(q>borde+1.3/rx)continue;if(q>borde){r(cx+x,cy+y,1,1,O);continue}
   const u=x/rx*.6+y/ry;r(cx+x,cy+y,1,1,V[u<-.75?1:u<.15?2:u<.75?3:4])}
  // hojas sueltas
  for(let i=0;i<26;i++){const x=cx+az(rx*2-8)-rx+4,y=cy+az(ry*2-8)-ry+4,n=y<cy?0:2;r(x,y,2,1,V[n]);r(x+2,y+1,2,1,V[n+1])}}}),7*32+16-64,11*32+4);
// bosque del borde
const ARBOL=sprite(44,56,()=>arbol(18,54));
const bosque=(x,b)=>pon(ARBOL,x-18,b+2);
for(let y=34;y<=688;y+=22){const d=(y/22|0)%2*6;bosque(8+d,y);if(y<330||y>405)bosque(472-d,y)}
for(let x=36;x<460;x+=26){bosque(x,30);bosque(x+8,714)}
// barandillas del puente: van en la capa de arriba
const BARANDA=sprite(12,104,()=>{const M='#3a2418',caja=(x,y,w,h,c,o=M)=>{r(x+1,y,w-2,h,o);r(x,y+1,w,h-2,o);r(x+1,y+1,w-2,h-2,c)};
 r(8,24,3,80,'rgba(20,40,70,.25)');
 caja(4,18,4,82,'#a9744a');r(5,19,1,80,'#f0c890');
 for(const y of[14,40,66,90]){caja(3,y,6,12,'#c9925c');r(4,y+1,4,2,'#f0c890')}});
for(const x of[215,253])pon(BARANDA,x,494);
// vallas, carteles, buzon y banco
const VALLA=sprite(20,20,()=>valla(0,1,1));
for(const x of[32,48,64,80,96,112,336,352,368,384,400,416])pon(VALLA,x,7*32-6);
const CARTEL=sprite(36,34,()=>cartel(0,0));
pon(CARTEL,13*32-2,11*32-2);
pon((()=>{const O='#383850',b=(x,y,w,h,c,o=O)=>{r(x+1,y,w-2,h,o);r(x,y+1,w,h-2,o);r(x+1,y+1,w-2,h-2,c)};
 const a=sprite(12,16,()=>{r(2,14,7,2,SOMBRA);
  b(4,9,4,7,'#885030');r(5,10,1,5,'#a86848');
  r(3,1,5,1,'#803040');r(3,2,5,1,'#d86050');
  b(1,2,9,8,'#d86050','#803040');r(2,3,7,1,'#f8a888');r(2,8,7,1,'#a84048');
  r(3,4,5,3,'#803040');r(4,5,3,1,'#f8f0e0');
  r(10,3,1,4,O);b(10,1,2,3,'#f8d048')});
 const c=hoja(24,32),x=c.getContext('2d');x.imageSmoothingEnabled=false;x.drawImage(a,0,0,24,32);return c})(),5*32+8,19*32-2);
pon(sprite(44,26,()=>{r(5,20,38,5,SOMBRA);for(const x of[3,35])r(x,10,4,13,'#4a3128');r(1,4,40,6,'#6b4634');r(2,5,38,3,'#c9925c');r(1,13,40,6,'#6b4634');r(2,14,38,3,'#e4b47c')}),9*32+10,9*32-4);
// farolas: el cristal usa el color de las ventanas, asi se enciende de noche
// la misma receta que el faro y la fuente: piedra redonda, contorno, luz por la izquierda, pixel doble
let FAROLA;
{const hazFarola=(L,C,D)=>{const O='#23222e',M='#4a4a5e',H='#7c7c94',S='#34344a';
const caja=(x,y,w,h,c)=>{r(x+1,y,w-2,h,O);r(x,y+1,w,h-2,O);r(x+1,y+1,w-2,h-2,c)};
const a=sprite(14,27,()=>{ov(7,24,5,2,SOMBRA);
 // pie de hierro
 caja(4,22,6,4,M);r(5,23,1,2,H);caja(5,20,4,3,M);
 // poste fino
 caja(5,11,4,10,M);r(6,12,1,8,H);r(7,12,1,8,S);
 // soporte y cristal
 r(3,11,8,2,O);r(4,11,6,1,M);
 caja(4,5,6,7,L);r(5,6,2,3,C);r(5,10,4,1,D);r(7,6,1,5,O);
 // tejadillo de hierro
 r(3,3,8,3,O);r(4,4,6,1,M);r(4,4,2,1,H);r(5,2,4,2,O);r(6,3,2,1,M);r(6,0,2,2,O)});
const c=hoja(28,54),x=c.getContext('2d');x.imageSmoothingEnabled=false;x.drawImage(a,0,0,28,54);return c};
// encendida (cristal amarillo) y apagada (cristal frio): sin luz no puede seguir brillando
FAROLA=hazFarola('#f8d048','#fff2a8','#d8982c');FAROLA.apagada=hazFarola('#6a7894','#8c9ab4','#525e78')}
const FAROLAS=[[5,5],[9,5],[4,12],[10,12],[5,15],[9,15],[5,20],[11,20]];
for(const[x,y]of FAROLAS)pon(FAROLA,x*32+2,(y+1)*32-8);

// ---------- mapa ----------
const W=15,H=22,G=Array.from({length:H},(_,y)=>Array.from({length:W},(_,x)=>x==0||x==W-1||y==0||y==H-1?'T':'.'));
const tapa=(c,x0,y0,x1,y1)=>{for(let y=y0;y<=y1;y++)for(let x=x0;x<=x1;x++)G[y][x]=c};
tapa('x',5,1,9,4);tapa('x',1,6,13,6);G[6][7]='.';tapa('x',1,7,3,9);tapa('x',10,7,12,9);tapa('x',7,9,7,10);
tapa('a',1,13,13,14);G[13][7]=G[14][7]=G[14][11]='.';tapa('x',2,16,4,18);tapa('x',10,16,12,18);
G[10][13]='x';G[18][5]='x';G[8][9]='x';G[11][14]='N';

tapa('.',5,1,9,2);for(const[x,y]of[[1,7],[10,7],[2,16],[10,16]])tapa('.',x,y,x+2,y);tapa('.',6,9,8,9);

// ---------- suelo, fijo ----------
const suelo=sprite(W*32,H*32,()=>{
 r(0,0,480,704,'#8fce72');
 for(let i=0;i<150;i++)ov(az(480),az(704),10+az(14),4+az(5),'#99d67a');
 for(let i=0;i<620;i++){const x=az(480),y=az(704);r(x,y,1,2,'#6fb45e');r(x+2,y-1,1,3,'#6fb45e');r(x+4,y,1,2,'#6fb45e');r(x+2,y-2,1,1,'#b4e68c')}
 // caminos: rectangulos en casillas
 const C=[[7,5,1,2],[2,7,1,1],[4,7,7,2],[4,9,2,3],[9,9,2,3],[2,10,13,2],[7,12,1,1],[7,15,1,5],[3,19,9,2]].map(c=>c.map((v,i)=>v*32+(i<2?4:-8)));
 C.push([136,320,208,64],[456,356,24,56]);
 const en=(x,y,m)=>C.some(([a,b,w,h])=>x>=a-m&&x<a+w+m&&y>=b-m&&y<b+h+m);
 for(const[m,col]of[[5,'#79b862'],[3,'#c9a76a'],[0,'#e8d095']])for(let y=0;y<704;y+=2)for(let x=0;x<480;x+=2){const d=((x*13+y*7)%17<6?2:0)+((x+y*3)%11<4?1:0);if(en(x,y,m-d))r(x,y,2,2,col)}
 for(let i=0;i<500;i++){const x=az(480),y=az(704);if(en(x,y,-5)){r(x,y,2,1,'#d3b578');if(i%3==0)r(x,y-1,2,1,'#f6e6b4')}}
 // talud del laboratorio y escaleras
 r(0,192,480,4,'#c4ec96');r(0,196,480,22,'#a98a68');r(0,196,480,3,'#c9ab84');r(0,215,480,4,'#6e5642');r(0,219,480,7,SOMBRA);
 for(let x=6;x<480;x+=18){r(x,200+(x%3)*3,9,4,'#8c7054');r(x+8,209,6,3,'#c9ab84')}
 r(222,188,36,36,'#6e5c66');for(let y=190;y<222;y+=7){r(224,y,32,5,'#d8ccc4');r(224,y+4,32,2,'#a89698')}
 // rio
 r(0,412,480,68,'#e8d095');r(0,416,480,60,'#c9a76a');r(0,419,480,55,'#4f9ec8');r(0,419,480,8,'#3a7ca8');r(0,462,480,12,'#6cbcdc');
 {const ME='#3a2418';for(let x=2;x<480;x+=13)for(const y of[413,476]){const a=x+(y>440?6:0);ov(a,y,5,3,ME);ov(a,y,4,2,'#aca6c0');r(a-3,y-2,4,1,'#eeecf4')}
 [44,150,318,430].forEach((x,i)=>{const y=i%2?466:438;ov(x,y,6,3,'#163c34');ov(x,y,5,2,'#58b858');r(x,y-2,1,3,'#4f9ec8');r(x-3,y-1,3,1,'#c0f890');if(i%2){ov(x,y-2,2,2,'#f58ca0');r(x,y-3,1,1,'#ffe678')}})}
 // puente y embarcadero
 const tablas=(x,y,w,h)=>{r(x,y,w,h,'#6b4634');for(let j=y+2;j<y+h-2;j+=7){r(x+2,j,w-4,5,'#c9925c');r(x+2,j,w-4,1,'#e4b47c')}};
 // puente: pilotes, tablero de tablones y sombra en el agua
 {const M='#3a2418',caja=(x,y,w,h,c,o=M)=>{r(x+1,y,w-2,h,o);r(x,y+1,w,h-2,o);r(x+1,y+1,w-2,h-2,c)};
 r(259,418,14,68,'rgba(20,50,80,.35)');
 for(const x of[214,258])for(const y of[430,464]){caja(x,y,9,18,'#8a5c3a');r(x-2,y+17,13,2,'#b8ecf6')}
 caja(222,406,36,92,'#c9925c');for(let y=409;y<495;y+=7){r(223,y,34,1,'#e4b47c');r(223,y+5,34,1,'#8a5c3a');r(226,y+2,1,1,M);r(253,y+2,1,1,M)}
 r(223,438,34,28,'rgba(255,240,200,.22)');r(222,498,40,3,SOMBRA)}
 tablas(356,446,24,36);r(380,450,4,30,SOMBRA);
 // flores
 for(let i=0;i<60;i++){const x=40+az(400),y=[240,370,520,640,100][i%5]+az(30);if(en(x,y,8)||(x>216&&x<296&&y>505&&y<580))continue;const c=i%3?'#fff8ee':'#f58ca0';r(x+1,y+3,3,2,'#5c9c50');r(x+1,y,2,4,c);r(x,y+1,4,2,c);r(x+1,y+1,2,2,'#ffe678')}});

// ---------- Ruta 1 ----------
const ARBOL2=sprite(44,56,()=>arbol(18,54));
let HIERBA,DELANTE,ROCAS;
{// mismos tonos y contorno que el pino
const O='#163c34',V=['#c0f890','#88e070','#58b858','#389048','#286838'];
// una mata: hojas en punta con contorno, claras arriba y oscuras abajo
function mata(x,y,h){
 for(const[dx,alto,inc]of[[-6,h-4,-2],[6,h-4,2],[-3,h-1,-1],[3,h-1,1],[0,h+1,0]]){
  const punto=i=>[x+dx+Math.round(inc*(i/alto)**2),y-i,i<alto*.4?2:i<alto*.8?1:0];
  for(let i=0;i<=alto;i++){const[px,py,an]=punto(i);r(px-an-1,py,an*2+3,1,O)}
  r(punto(alto)[0],y-alto-1,1,1,O);
  for(let i=0;i<=alto;i++){const[px,py,an]=punto(i),f=i/alto,n=f>.75?0:f>.5?1:f>.25?2:3;
   r(px-an,py,an*2+1,1,V[n]);if(an)r(px+1,py,an,1,V[n+1])}}}
HIERBA=sprite(32,36,()=>{for(const[x,y]of[[8,18],[24,18],[0,26],[16,26],[32,26],[8,34],[24,34]])mata(x,y,11)});
DELANTE=sprite(32,14,()=>{for(const x of[0,16,32])mata(x,13,9);for(const x of[8,24])mata(x,14,8)});

// roca: perfil fila a fila, luz arriba a la izquierda, facetas y grietas
function piedra(x0,y0,perfil){
 const dentro=(x,y)=>{const f=perfil[y-y0];return !!f&&x>=x0+f[0]&&x<x0+f[1]};
 for(let y=0;y<30;y++)for(let x=0;x<40;x++){
  if(dentro(x,y)){const[a,b]=perfil[y-y0],u=(x-x0-a)/(b-a),v=(y-y0)/perfil.length;
   let n=v<.3?1:v<.68?2:3;if(u>.66)n++;if(u<.28)n--;if((x*3+y*7)%13==0)n++;
   r(x,y,1,1,['#eeecf4','#d2cee0','#aca6c0','#88829e','#6a6482'][Math.max(0,Math.min(4,n))])}
  else if(dentro(x+1,y)||dentro(x-1,y)||dentro(x,y+1)||dentro(x,y-1))r(x,y,1,1,O)}}
ROCAS=sprite(40,30,()=>{ov(22,25,18,4,SOMBRA);
 piedra(4,5,[[7,13],[5,16],[3,18],[2,19],[1,20],[1,21],[0,21],[0,22],[0,22],[0,22],[0,22],[0,22],[0,22],[0,22],[1,22],[1,21],[2,21],[3,20],[4,19],[6,17]]);
 r(13,9,1,3,O);r(12,12,1,2,O);r(11,14,1,2,'#6a6482');
 piedra(23,15,[[4,9],[2,11],[1,12],[0,13],[0,14],[0,14],[0,14],[0,14],[1,13],[2,12],[4,10]]);
 for(const[x,y]of[[5,26],[22,26],[36,26]]){r(x-2,y-2,1,3,O);r(x,y-4,1,5,O);r(x+2,y-2,1,3,O);r(x-1,y-1,1,2,V[2]);r(x,y-3,1,4,V[1]);r(x+1,y-1,1,2,V[2])}});}
const ARBUSTO=sprite(40,32,()=>{const M='#3a2418',caja=(x,y,w,h,c,o=M)=>{r(x+1,y,w-2,h,o);r(x,y+1,w,h-2,o);r(x+1,y+1,w-2,h-2,c)};
 const O='#163c34',S=SOMBRA,V=['#c0f890','#88e070','#58b858','#389048','#286838'];ov(20,27,18,4,S);
 const bolas=[[11,19,9],[29,19,9],[20,13,11],[20,21,9]];
 const dentro=(x,y)=>y<28&&bolas.some(([a,b,q])=>(x+.5-a)**2+(y+.5-b)**2<=q*q);
 for(let y=0;y<32;y++)for(let x=0;x<40;x++){
  if(dentro(x,y)){const u=(x-20)+(y-17)*1.6;r(x,y,1,1,V[u<-14?0:u<0?1:u<14?2:u<22?3:4])}
  else if(dentro(x+1,y)||dentro(x-1,y)||dentro(x,y+1)||dentro(x,y-1))r(x,y,1,1,O)}
 // escamas de hoja
 for(const[x,y,n]of[[9,14,2],[17,7,2],[25,9,2],[13,19,3],[22,16,3],[31,17,3],[8,23,3],[18,24,4],[27,23,4]]){r(x,y,1,2,V[n]);r(x+1,y+2,2,1,V[n]);r(x+3,y,1,2,V[n]);r(x+1,y-1,2,1,V[n-2]||V[0])}
 for(const[x,y]of[[10,19],[25,13],[31,23]]){caja(x-1,y-1,5,5,'#e0604c','#7a2e34');r(x,y,1,1,'#ffc0a8')}});
const POSTE=sprite(36,40,()=>cartel(0,5));
const OBJETO=sprite(14,16,()=>{ov(7,14,6,2,SOMBRA);ov(7,9,5,5,'#4a2a5e');ov(7,9,4,4,'#9a5cc4');ov(5,7,2,2,'#c494e4');r(3,9,9,1,'#ffe27a');r(6,8,3,3,'#fff6c8');r(5,2,5,3,'#4a2a5e');r(6,2,3,2,'#c9925c')});
let fondo;
function sueloRuta(m){return fondo||=sprite(m[0].length*32,m.length*32,()=>{const W=m[0].length*32,H=m.length*32;
 r(0,0,W,H,'#8fce72');
 for(let i=0;i<W*H/2200;i++)ov(az(W),az(H),10+az(14),4+az(5),'#99d67a');
 for(let i=0;i<W*H/560;i++){const x=az(W),y=az(H);r(x,y,1,2,'#6fb45e');r(x+2,y-1,1,3,'#6fb45e');r(x+4,y,1,2,'#6fb45e');r(x+2,y-2,1,1,'#b4e68c')}
 // el cesped es el mismo en toda la ruta
 for(let i=0;i<W*H/6000;i++){const x=az(W),y=az(H),c=i%3?'#fff8ee':'#f58ca0';if(m[y/32|0][x/32|0]!='.')continue;r(x+1,y,2,4,c);r(x,y+1,4,2,c);r(x+1,y+1,2,2,'#ffe678')}
 // camino de salida, charca y bordes
 const es=(x,y,c)=>m[y]?.[x]==c;
 m.forEach((f,y)=>[...f].forEach((c,x)=>{const X=x*32,Y=y*32;

  // el borde va arriba de la casilla: se ve que estas a un paso de saltar
  if(c=='_'){const Y4=Y+4,i=es(x-1,y,'_')?0:3,d=es(x+1,y,'_')?0:3;r(X+i,Y4,32-i-d,4,'#b4e68c');r(X+i,Y4+4,32-i-d,14,'#9a6a44');r(X+i,Y4+4,32-i-d,3,'#c89a68');
   for(let k=4;k<30;k+=9){r(X+k,Y4+9,5,3,'#7a4e34');r(X+k+4,Y4+13,4,2,'#b4845a')}r(X+i,Y4+18,32-i-d,3,'#5a3a30');r(X+i,Y4+21,32-i-d,3,'#5c9c50')}}));
 // agua: la misma receta que el rio del pueblo (orilla de arena, piedras y nenufares)
 {const W_=(x,y)=>es(x,y,'~'),ME='#3a2418';let n=0;
  const piedra=(x,y)=>{ov(x,y,5,3,ME);ov(x,y,4,2,'#aca6c0');r(x-3,y-2,4,1,'#eeecf4')};
  const cada=f=>m.forEach((fi,y)=>[...fi].forEach((c,x)=>{if(c=='~')f(x,y,x*32,y*32)}));
  cada((x,y,X,Y)=>{const u=!W_(x,y-1),d=!W_(x,y+1),i=!W_(x-1,y),k=!W_(x+1,y),borde=(g,col)=>r(X+(i?g:0),Y+(u?g:0),32-(i?g:0)-(k?g:0),32-(u?g:0)-(d?g:0),col);
   borde(0,'#e8d095');borde(3,'#c9a76a');borde(6,'#4f9ec8');
   if(u)r(X+(i?6:0),Y+6,32-(i?6:0)-(k?6:0),7,'#3a7ca8');if(d)r(X+(i?6:0),Y+17,32-(i?6:0)-(k?6:0),9,'#6cbcdc')});
  cada((x,y,X,Y)=>{for(const p of[6,19,30]){if(!W_(x,y-1))piedra(X+p-2,Y+4);if(!W_(x,y+1))piedra(X+p+2,Y+28)}
   for(const p of[11,23]){if(!W_(x-1,y))piedra(X+4,Y+p);if(!W_(x+1,y))piedra(X+28,Y+p)}
   if(W_(x-1,y)&&W_(x,y+1)&&++n%3==1){const a=X+10,b=Y+18;ov(a,b,6,3,'#163c34');ov(a,b,5,2,'#58b858');r(a,b-2,1,3,'#4f9ec8');r(a-3,b-1,3,1,'#c0f890');if(n%2){ov(a,b-2,2,2,'#f58ca0');r(a,b-3,1,1,'#ffe678')}}});}
 // camino a Faroluz: la misma receta que sus calles (amarillo claro, borde ondulado), al doble
 {const C=[];m.forEach((f,y)=>[...f].forEach((c,x)=>{if(c==':')C.push([x,y])}));const P=(x,y)=>x>=m[0].length||m[y]?.[x]==':';
  for(const[x,y]of C){const X=x*32,Y=y*32,u=!P(x,y-1),d=!P(x,y+1),i=!P(x-1,y),k=!P(x+1,y);r(X-(i?6:0),Y-(u?6:0),32+(i?6:0)+(k?6:0),32+(u?6:0)+(d?6:0),'#b8e8b0')}
  for(const[x,y]of C){const X=x*32,Y=y*32;for(let n=0;n<32;n+=8){const q=n>>3&1?2:0;if(!P(x,y-1))r(X+n,Y-4+q,8,6,'#d8d890');if(!P(x,y+1))r(X+n,Y+30-q,8,6,'#d8d890');if(!P(x-1,y))r(X-4+q,Y+n,6,8,'#d8d890');if(!P(x+1,y))r(X+30-q,Y+n,6,8,'#d8d890')}}
  for(const[x,y]of C)r(x*32,y*32,32,32,'#f0e898');
  for(const[x,y]of C)for(let j=8;j<26;j+=16)for(let i=j%32==8?8:20;i<24;i+=24){r(x*32+i,y*32+j,2,2,'#d8d078');r(x*32+i+6,y*32+j+6,2,2,'#f8f4c0')}}
 // entrada: tierra que viene del pueblo
 for(const[m,col]of[[5,'#79b862'],[3,'#c9a76a'],[0,'#e8d095']])for(let y=15*32-12;y<17*32+12;y+=2)for(let x=0;x<96;x+=2){const d=((x*13+y*7)%17<6?2:0)+((x+y*3)%11<4?1:0),k=m-d;if(y>=15*32+4-k&&y<17*32-4+k&&x<68+k)r(x,y,2,2,col)}})}
function brillos(c,m,ms){m.forEach((f,y)=>[...f].forEach((t,x)=>{if(t!='~')return;for(let i=0;i<3;i++){const n=x*7+y*13+i*11,a=(n*17+ms/(n%3?70:45))%18|0,b=9+i*6+(Math.sin(ms/400+n)>.6?1:0);
 c.fillStyle=n%4?'#b8ecf6':'#6cbcdc';c.fillRect((x*32+6+a)*2,(y*32+b)*2,(4+n%5)*2,2)}}))}
const ruta={brillos,suelo:sueloRuta,hierba:HIERBA,delante:DELANTE,arbol:ARBOL2,rocas:ROCAS,arbusto:ARBUSTO,poste:POSTE,objeto:OBJETO};

// ---- interiores: misma receta que el pueblo, todo de frente ----
const L='#5a3a34',MAD=['#6b4634','#8a5a3c','#bd7c4a','#dca06a'],MET=['#4d5a72','#8393aa','#b9c6d6','#eef4f8'];
const OS='#38221e';
const caja=(x,y,w,h,c,o=L)=>{r(x,y,w,h,o);r(x+1,y+1,w-2,h-2,c)};
const bote=(x,y,c)=>{r(x+1,y,4,2,MAD[1]);caja(x,y+2,6,9,'#dff2f6','#4d5a72');r(x+1,y+6,4,4,c);r(x+1,y+3,1,6,'#fff')};
const planta=(x,y)=>{for(const[dx,dy,a,b]of[[0,-17,7,7],[-6,-12,5,5],[6,-12,5,5]]){ov(x+dx,y+dy,a+1,b+1,OS);ov(x+dx,y+dy,a,b,'#47a064');ov(x+dx-2,y+dy-2,a-3,b-3,'#72c272')}caja(x-6,y-9,12,10,'#d9704a',OS);r(x-4,y-6,2,5,'#ef9060');caja(x-8,y-11,16,4,'#ef9060',OS)};
const mueble=(w,h,fn)=>{const c=sprite(w,h,()=>{r(2,h-4,w-3,4,SOMBRA);fn(w,h)});c.pix=true;return c};
const muebles={
 cocina:mueble(96,58,()=>{
  caja(1,22,94,34,'#c9925c',OS);r(2,23,92,3,'#f6e2bc');r(2,26,92,3,'#dcb683');r(2,29,92,2,MAD[0]);r(2,52,92,3,MAD[1]);
  for(const x of[4,35,66]){caja(x,32,27,19,'#dca06a',MAD[0]);r(x+2,34,23,1,'#f0c48c');r(x+2,48,23,1,MAD[2]);r(x+10,36,7,3,OS);r(x+11,37,5,1,'#ffd966')}
  caja(5,13,25,10,MET[1],OS);r(6,14,23,2,MET[3]);for(const x of[11,23]){ov(x,19,4,2,OS);ov(x,19,2,1,'#ef7060')}
  caja(9,6,17,12,'#ef7060',OS);r(11,8,3,8,'#ffa090');r(22,8,2,8,'#c2463c');r(8,5,19,3,OS);r(9,6,17,1,'#ffa090');r(16,2,4,3,OS);r(6,9,3,3,OS);r(26,9,3,3,OS);
  caja(36,18,26,6,MET[2],OS);r(38,19,22,3,'#7cc4e4');r(38,19,22,1,'#4d5a72');caja(47,6,5,14,MET[2],OS);caja(47,6,13,5,MET[2],OS);r(49,8,9,1,MET[3]);r(57,12,1,3,'#7cc4e4');
  ov(79,20,13,4,OS);ov(79,19,12,3,'#c9925c');ov(79,15,10,6,OS);ov(79,15,9,5,'#e8a855');ov(77,13,5,2,'#ffd28a');for(const x of[74,79,84])r(x,13,2,5,'#c47f3a')}),
 libros:mueble(56,66,()=>{caja(1,1,54,64,MAD[2],OS);r(2,2,52,3,MAD[3]);r(2,61,52,3,MAD[1]);
  for(let f=0;f<3;f++){const y=7+f*18;caja(5,y-1,46,17,'#3e2620',OS);let x=7;while(x<46){const w=3+az(3),h=10+az(5),c=['#ef7060','#5a9ad8','#ffd966','#5cae68','#c58ad0','#f4e3bd'][az(6)];caja(x-1,y+15-h,w+2,h+1,c,OS);r(x,y+16-h,1,h-1,'#fff5');r(x,y+18-h,w,1,'#0004');x+=w+1}r(3,y+15,50,3,MAD[3]);r(3,y+17,50,1,MAD[0])}}),
 cama:mueble(62,58,()=>{caja(1,2,10,54,MAD[2]);r(2,3,8,3,MAD[3]);
  caja(9,12,50,38,'#fbf6ee');caja(13,18,13,26,'#ffffff','#a9989c');r(23,20,2,22,'#dcd2d0');
  caja(29,11,30,40,'#5a9ad8','#2f5580');r(30,12,6,38,'#fbf6ee');r(36,12,2,38,'#2f5580');for(let y=18;y<46;y+=12)r(46,y,5,5,'#ffd966');
  caja(9,49,50,7,MAD[1]);r(10,50,48,2,MAD[3]);caja(55,14,6,43,MAD[1]);r(56,15,4,3,MAD[3])}),
 mesita:mueble(30,48,()=>{caja(3,26,24,20,MAD[2]);r(4,27,22,3,MAD[3]);caja(6,33,18,8,MAD[1]);r(13,36,4,2,'#ffd966');
  r(14,15,2,11,MAD[0]);r(10,24,10,3,MAD[0]);poly([[10,4],[20,4],[25,17],[5,17]],L);poly([[11,5],[19,5],[23,16],[7,16]],'#ffd966');r(11,6,3,10,'#fff0a8')}),
 sofa:mueble(30,70,()=>{ // de perfil, mirando a la tele: respaldo, asiento en dos cojines y brazos redondeados
  for(const y of[62]){r(5,y,4,6,OS);r(23,y,4,6,OS)}
  caja(1,6,12,60,'#2f7a58',OS);r(2,7,4,58,'#47a064');r(2,7,2,58,'#72c272');
  caja(10,14,19,22,'#47a064',OS);caja(10,35,19,22,'#47a064',OS);for(const y of[16,37]){r(12,y,15,3,'#72c272');r(12,y+15,15,3,'#2f7a58');r(26,y,2,18,'#2f7a58')}
  for(const y of[4,54]){caja(3,y,27,12,'#47a064',OS);r(5,y+1,23,3,'#72c272');r(4,y+8,25,3,'#2f7a58');r(3,y,1,1,SOMBRA);r(29,y,1,1,SOMBRA)}
  caja(12,19,8,13,'#ffd966',OS);r(13,20,6,3,'#fff0a8')}),
 tele:mueble(30,70,()=>{ // mueble bajo con la tele de perfil encima
  caja(5,40,24,28,MAD[2],OS);r(6,41,22,3,MAD[3]);r(6,64,22,3,MAD[1]);for(const y of[47,56]){caja(8,y,18,8,MAD[1],OS);r(9,y+1,16,1,MAD[3]);r(15,y+3,4,2,'#ffd966')}
  caja(13,36,12,5,MET[0],OS);r(17,31,4,6,OS);
  caja(10,2,11,31,'#3c4658',OS);r(12,5,4,25,'#7cc4e4');r(12,5,4,7,'#b8e6f6');r(12,22,4,8,'#5cae68');r(13,8,1,12,'#fff9');caja(20,8,8,19,'#232c40',OS);r(21,10,2,15,'#4d5a72')}),
 comedor:mueble(96,68,()=>{ // vista desde arriba: cada silla tiene el respaldo por fuera y mira a la mesa
  const silla=(x,y,m)=>{const X=(a,w)=>m?x+22-a-w:x+a;
   for(const a of[3,17])caja(X(a,4),y+17,4,8,MAD[1],OS);
   caja(X(3,19),y+4,19,16,MAD[2],OS);caja(X(7,13),y+6,13,11,'#ef8a70',OS);r(X(8,11),y+7,11,2,'#ffb09a');
   caja(X(0,6),y,6,22,MAD[2],OS);r(X(1,2),y+2,2,17,MAD[3])};
  for(const y of[6,34]){silla(3,y,0);silla(71,y,1)}
  for(const x of[29,61])caja(x,50,6,15,MAD[1],OS);
  caja(26,6,44,48,MAD[2],OS);r(28,8,40,2,MAD[3]);r(27,45,42,1,OS);r(27,46,42,7,MAD[1]);
  caja(32,12,32,28,'#fbf6ee',OS);r(34,14,28,24,'#f4e3bd');
  for(const y of[18,33])for(const x of[39,57]){ov(x,y,4,3,OS);ov(x,y,3,2,'#fff')}
  caja(44,23,9,10,'#7cc4e4',OS);for(const[x,y,c]of[[45,19,'#f58ca0'],[51,18,'#ffd966']]){r(x,y+2,1,5,'#2f7a58');ov(x,y,3,3,OS);ov(x,y,2,2,c)}}),
 tele_f:mueble(62,62,()=>{caja(3,38,56,23,MAD[2],OS);r(4,39,54,3,MAD[3]);for(const x of[7,33]){caja(x,46,22,11,MAD[1],OS);r(x+1,47,20,1,MAD[3]);r(x+9,50,4,2,'#ffd966')}
  caja(25,33,12,6,MET[0],OS);caja(9,4,44,31,'#3c4658',OS);caja(13,8,36,23,'#7cc4e4',OS);r(14,9,34,7,'#b8e6f6');ov(23,27,8,3,'#47a064');ov(38,26,10,4,'#5cae68');r(14,28,34,3,'#47a064');r(16,11,8,2,'#fff')}),
 cama_v:mueble(52,68,()=>{caja(1,1,50,16,MAD[2],OS);r(3,3,46,3,MAD[3]);r(3,12,46,3,MAD[1]);
  caja(3,12,46,52,'#fbf6ee',OS);caja(11,16,30,12,'#fff',OS);r(13,25,26,2,'#dcd2d0');
  caja(3,32,46,30,'#ef7060',OS);r(4,33,44,7,'#fbf6ee');r(4,39,44,2,'#c2463c');r(5,42,4,17,'#ffa090');for(let y=45;y<58;y+=9)for(let x=13;x<44;x+=9)r(x,y,4,4,'#ffd966');
  caja(1,58,50,9,MAD[1],OS);r(3,59,46,3,MAD[2])}),
 consola:mueble(34,48,()=>{caja(5,4,24,22,'#b9c6d6',OS);caja(8,7,18,14,'#2f5580',OS);r(10,9,6,3,'#7cc4e4');r(19,15,5,3,'#8fe0b0');r(13,26,8,4,OS);
  caja(3,29,28,10,'#4d5a72',OS);r(5,31,24,2,'#8393aa');r(23,35,4,2,'#ef7060');caja(10,41,14,6,'#fbf6ee',OS);r(13,43,2,2,'#ef7060');r(19,43,2,2,'#5a9ad8')}),
 frascos:mueble(56,64,()=>{caja(2,8,52,55,MAD[1],OS);r(3,9,50,3,MAD[3]);const C=['#5cae68','#f0a040','#c58ad0','#5a9ad8','#ef7060'];
  for(let f=0;f<3;f++){const y=16+f*15;for(let k=0;k<5;k++)bote(7+k*9,y,C[(k+f*2)%5]);r(3,y+11,50,3,MAD[2])}}),
 tanque:mueble(52,66,()=>{caja(6,52,40,13,MET[1],OS);r(9,56,6,4,'#ffd966');r(18,56,6,4,'#ef7060');
  caja(9,8,34,45,'#8fe0b0',OS);r(12,11,4,38,'#d8fae8');ov(27,36,7,9,'#47a064');ov(24,33,2,2,'#eef4f8');
  for(const[x,y]of[[31,18],[20,24],[34,28],[23,45]])ov(x,y,2,2,'#eef4f8');caja(6,2,40,8,MET[2],OS)}),
 pc:mueble(60,58,()=>{caja(3,34,54,22,MET[2],OS);r(4,35,52,3,MET[3]);caja(8,42,20,11,MET[1],OS);
  caja(10,2,40,28,'#3c4658',OS);r(13,5,34,20,'#1f5048');for(const[y,w]of[[8,22],[12,14],[16,26],[20,10]])r(16,y,w,2,'#8fe0b0');
  r(27,30,6,5,MET[0]);caja(14,36,32,5,'#eef4f8',OS)}),
 matraces:mueble(96,58,()=>{caja(2,26,92,8,MET[3],OS);for(const x of[6,86])r(x,34,4,22,MET[0]);caja(10,44,76,5,MET[2],OS);
  for(const[x,c]of[[18,'#5cae68'],[46,'#f0a040'],[74,'#c58ad0']]){poly([[x-3,6],[x+3,6],[x+12,26],[x-12,26]],'#4d5a72');poly([[x-2,7],[x+2,7],[x+10,25],[x-10,25]],'#dff2f6');poly([[x-6,16],[x+6,16],[x+10,25],[x-10,25]],c);r(x-4,3,8,4,MAD[2]);ov(x-2,21,1,1,'#fff')}
  for(let k=0;k<3;k++)bote(28+k*4+(k>1?22:0),15,'#5a9ad8')}),
 mesa:mueble(96,48,()=>{for(const x of[6,86])r(x,28,4,18,MAD[0]);caja(2,16,92,16,MAD[2],OS);r(3,17,90,3,MAD[3]);r(3,27,90,4,MAD[1]);
  for(const[x,y]of[[12,11],[34,14],[38,11]]){caja(x,y,20,13,'#fbf6ee',OS);for(let k=3;k<11;k+=3)r(x+3,y+k,13,1,'#8393aa')}
  caja(66,7,14,15,'#ef7060',OS);r(80,10,4,7,L);r(68,9,3,11,'#ffa090')}),
 // Casa de Reposo: contorno oscuro, tapa clara y frente en sombra
 incubadora:mueble(64,58,()=>{caja(2,28,60,26,MAD[2],OS);r(3,29,58,3,MAD[3]);r(3,50,58,3,MAD[1]);for(const x of[8,37]){caja(x,37,19,9,MAD[1],OS);r(x+8,40,4,2,'#ffd966')}
  for(const[x,c]of[[17,'#ef7060'],[47,'#5a9ad8']]){ov(x,18,13,14,OS);ov(x,18,12,13,'#cfeef6');ov(x,21,7,8,OS);ov(x,21,6,7,'#fbf6ee');r(x-6,20,12,3,c);r(x-7,11,3,8,'#fff');caja(x-11,28,23,6,MET[2],OS)}}),
 estante:mueble(64,74,()=>{caja(1,1,62,72,MAD[1],OS);caja(1,1,62,9,MAD[3],OS);r(3,8,58,1,MAD[2]);
  for(let f=0;f<3;f++){const y=13+f*20;caja(5,y,54,17,'#3a2420',OS);let x=7;for(let n=0;x<54;n++){const w=4+(n+f)%2,h=11+(n*3+f)%4,c=['#e0604c','#4f8fd0','#f0c050','#58a868','#b878c0','#f4e3bd'][(n+f*2)%6];
    r(x,y+16-h,w,h,c);r(x,y+16-h,1,h,'#fff5');r(x,y+19-h,w,1,'#0004');x+=w+1}r(3,y+17,58,2,MAD[3]);r(3,y+19,58,1,OS)}}),
 botiquin:mueble(64,74,()=>{caja(1,1,62,72,'#f4eee8',OS);caja(1,1,62,9,'#ffffff',OS);
  caja(6,13,52,28,'#bfe2ee',OS);r(8,27,48,2,'#f4eee8');
  for(let n=0;n<5;n++){const x=10+n*9,c=['#58a868','#f0a040','#4f8fd0','#e0604c','#b878c0'][n];for(const y of[18,31]){caja(x,y,7,9,y<20?c:'#f4eee8',OS);r(x+2,y-2,3,2,MAD[0]);r(x+1,y+2,1,5,'#fff8');if(y>20)r(x+1,y+3,5,3,c)}}
  r(31,15,2,24,'#f4eee8');r(10,15,8,1,'#fff');
  for(const x of[5,33]){caja(x,45,26,25,'#dcd2cc',OS);r(x+1,46,24,2,'#fff');r(x+(x<20?20:4),54,2,7,OS)}
  r(15,50,6,14,'#3f8a54');r(11,54,14,6,'#3f8a54')}),
 barra:mueble(96,46,()=>{caja(3,16,90,29,MAD[1],OS);caja(0,7,96,12,MAD[3],OS);r(1,15,94,3,MAD[2]);r(2,9,92,1,'#f2c690');
  for(const x of[8,37,66]){caja(x,22,22,19,MAD[0],OS);r(x+2,24,18,15,MAD[2]);r(x+2,24,18,1,MAD[3])}r(4,42,88,2,MAD[0]);
  ov(18,9,7,5,OS);ov(18,8,6,4,'#d0584a');r(16,1,5,3,OS);r(14,6,3,1,'#f59a8a'); // timbre
  caja(62,3,24,9,'#fbf6ee',OS);r(74,4,1,7,MET[1]);for(const x of[65,77])for(const y of[5,7,9])r(x,y,7,1,MET[1])}), // libro de visitas
 barra_l:mueble(224,36,()=>{caja(3,12,218,23,MAD[1],OS);caja(0,3,224,11,MAD[3],OS);r(2,5,220,1,'#f2c690');
  for(let x=10;x<200;x+=30){caja(x,17,24,14,MAD[0],OS);r(x+2,19,20,10,MAD[2]);r(x+2,19,20,1,MAD[3])}r(4,32,216,2,MAD[0]);
  ov(22,4,7,4,OS);ov(22,3,6,3,'#d0584a');r(20,0,5,2,OS);caja(186,1,24,8,'#fbf6ee',OS);r(198,2,1,6,MET[1]);for(const x of[189,201])for(const y of[3,5,7])r(x,y,7,1,MET[1])}),
 barra_t:mueble(160,36,()=>{caja(3,12,154,23,MAD[1],OS);caja(0,3,160,11,MAD[3],OS);r(2,5,156,1,'#f2c690');
  for(let x=8;x<135;x+=30){caja(x,17,24,14,MAD[0],OS);r(x+2,19,20,10,MAD[2]);r(x+2,19,20,1,MAD[3])}r(4,32,152,2,MAD[0]);
  caja(16,0,22,11,MET[2],OS);r(18,2,18,3,'#8fe0b0');for(let x=19;x<35;x+=4)r(x,7,2,2,OS);for(const x of[124,136]){ov(x,6,6,5,OS);ov(x,6,5,4,'#9a5cc4');r(x-5,6,11,1,OS);r(x-1,5,2,3,'#ffe27a')}}),
 vitrina:mueble(64,60,()=>{caja(1,2,62,54,MAD[1],OS);caja(5,6,54,46,MAD[0],OS);for(const y of[20,36,51]){r(5,y,54,3,MAD[3]);r(5,y+3,54,1,OS)}
  ['#ef7060','#5a9ad8','#8fe0b0','#eeb044','#9a5cc4'].forEach((c,i)=>{const x=8+i*10;caja(x,10,7,10,c,OS);r(x+2,8,3,3,OS);r(x+1,12,2,5,'#fff8');ov(x+4,31,4,5,OS);ov(x+4,31,3,4,['#eeb044','#ef7060','#5a9ad8','#9a5cc4','#8fe0b0'][i]);caja(x,41,8,10,i%2?'#f6e2bc':'#dca06a',OS)})}),
 cajas:mueble(32,44,()=>{for(const[x,y,w,h]of[[2,20,28,22],[6,3,21,18]]){caja(x,y,w,h,'#c9925c',OS);r(x+2,y+2,w-4,2,'#f0c48c');r(x+w/2-2,y+1,4,h-2,MAD[1])}}),
 portilla:mueble(32,30,()=>{caja(1,6,30,23,MAD[2],OS);for(let x=4;x<28;x+=6)r(x,9,3,17,MAD[0]);r(2,7,28,2,MAD[3])}),
 banco_r:mueble(32,68,()=>{ // dos sillones de perfil, como las sillas de casa
  for(const y of[4,36]){for(const x of[5,23])caja(x,y+22,5,8,MAD[1],OS);caja(5,y+6,25,18,MAD[2],OS);caja(10,y+8,18,13,'#5a9ad8',OS);r(11,y+9,16,2,'#8cc0ee');caja(1,y,8,28,MAD[2],OS);r(3,y+2,2,23,MAD[3])}}),
 mesa_te:mueble(96,50,()=>{for(const x of[6,84])caja(x,30,7,19,MAD[1],OS);caja(2,14,92,20,MAD[3],OS);r(3,29,90,4,MAD[1]);
  caja(30,12,36,24,'#f4eee8',OS);r(31,13,34,2,'#fff');r(31,30,34,3,'#dcd2cc');r(33,26,30,2,'#e0604c'); // mantel
  ov(48,18,10,8,OS);ov(48,18,9,7,'#58a8a0');r(56,15,8,4,OS);r(56,16,7,2,'#58a8a0');r(45,8,7,4,OS);r(46,9,5,2,'#8cd0c4');r(43,14,4,2,'#c4ece4'); // tetera
  for(const x of[12,76]){ov(x+4,22,8,3,OS);ov(x+4,21,7,2,'#f4eee8');caja(x,14,9,8,'#ffffff',OS);r(x+1,15,7,2,'#a9744a')}}),
 planta_r:mueble(32,58,()=>{caja(7,40,18,16,'#c2644c',OS);caja(5,36,22,7,'#d8806a',OS);
  for(const[x,y,a,b]of[[16,27,13,12],[9,20,8,9],[23,19,8,9],[16,10,9,9]]){ov(x,y,a+1,b+1,OS);ov(x,y,a,b,'#3f8a54');ov(x-2,y-3,a-4,b-5,'#68b86c')}}),
 maceta:mueble(30,48,()=>{caja(7,34,16,12,'#c2644c');r(5,32,20,4,'#a04c3a');ov(15,20,11,12,'#47894c');ov(10,16,7,8,'#5aa45a');ov(19,12,7,8,'#8cc86c')}),
 micro:mueble(30,44,()=>{caja(4,34,22,9,MET[1],OS);r(17,12,6,23,MET[0]);r(18,13,3,21,MET[2]);
  caja(9,4,9,20,'#eef4f8',OS);r(10,1,7,4,'#232c40');r(11,23,5,5,'#232c40');caja(6,29,18,4,MET[2],OS)})};

// muebles de frente con la receta del faro y la farola: pixel doble, contorno, luz por la izquierda
{const O='#383850',MAD=['#6b4634','#8a5a3c','#bd7c4a','#dca06a','#f0c48c'],HOJA=['#286838','#389048','#58b858','#88e070'],BARRO=['#843c34','#a84c3c','#d9704a','#ef9060'];
const caja=(x,y,w,h,c,o=O)=>{r(x+1,y,w-2,h,o);r(x,y+1,w,h-2,o);r(x+1,y+1,w-2,h-2,c)};
const tiesto=(cx,y,w)=>{const h=w>>1;caja(cx-h+1,y+2,w-2,7,BARRO[2]);r(cx-h+2,y+3,2,5,BARRO[3]);r(cx+h-4,y+3,2,5,BARRO[1]);caja(cx-h,y,w,4,BARRO[2]);r(cx-h+1,y+1,w-3,1,BARRO[3])};
// copa de hojas en bolas, luz arriba a la izquierda
const copa=bolas=>{for(const[x,y,a,b]of bolas)ov(x,y,a+1,b+1,'#163c34');for(const[x,y,a,b]of bolas){ov(x,y,a,b,HOJA[1]);ov(x-1,y-1,a-1,b-1,HOJA[2]);ov(x-2,y-2,Math.max(1,a-4),Math.max(1,b-4),HOJA[3])}};
const P={
 'Planta grande':['planta_r',16,29,()=>{tiesto(8,18,12);r(7,14,2,5,MAD[0]);copa([[8,12,6,5],[5,8,4,4],[11,8,4,4],[8,5,4,3]])}],
 'Maceta':['maceta',15,24,()=>{tiesto(7,13,10);copa([[7,10,5,4],[4,8,3,3],[10,7,3,3],[7,5,3,3]])}],
 'Estantería':['libros',28,33,()=>{caja(1,1,26,31,MAD[2]);r(2,2,23,1,MAD[4]);r(2,3,1,28,MAD[3]);r(25,2,1,29,MAD[1]);
  for(let f=0;f<3;f++){const y=4+f*9;r(3,y,22,8,'#3e2620');let x=4;for(const[w,h,c]of[[3,6,0],[2,5,1],[3,7,2],[2,6,3],[3,5,0],[2,7,1],[2,6,2]].slice(f).concat([[3,6,0],[2,5,3],[3,7,1]].slice(0,f))){if(x+w>24)break;const C=[['#d86050','#f8a888'],['#5090d0','#98d0f0'],['#eeb044','#ffd470'],['#60a860','#a8e098']][c];r(x,y+8-h,w,h,C[0]);r(x,y+9-h,1,h-1,C[1]);r(x,y+8-h,w,1,O);x+=w+1}r(2,y+8,24,1,MAD[4])}}],
 'Mesita con lámpara':['mesita',15,24,()=>{caja(2,13,11,9,MAD[2]);r(3,14,9,1,MAD[4]);r(3,15,1,6,MAD[3]);caja(4,16,7,4,MAD[1]);r(7,17,1,2,'#f8d048');
  r(3,22,2,1,O);r(10,22,2,1,O);caja(6,9,3,5,'#8c86a0');r(7,10,1,3,'#d8d0d8');
  for(let i=0;i<8;i++){const w=3+(i>>1);r(7-w,2+i,w*2+1,1,O);if(i>0&&i<7){r(8-w,2+i,w*2-1,1,'#f8d048');r(8-w,2+i,2,1,'#fff2a8');r(6+w,2+i,1,1,'#d8982c')}}}],
 'Mesa de té':['mesa_te',48,25,()=>{for(const x of[4,40]){caja(x,14,4,10,MAD[1]);r(x+1,15,1,8,MAD[2])}caja(1,7,46,10,MAD[3]);r(2,8,44,1,MAD[4]);r(2,14,44,2,MAD[1]);
  caja(15,6,18,12,'#f4eee8');r(16,7,16,1,'#fff');r(16,14,16,1,'#d86050');r(16,16,16,1,'#c8c0c8');
  ov(24,9,6,4,O);ov(24,9,5,3,'#58a8a0');ov(22,8,2,1,'#c4ece4');r(29,7,4,2,O);r(29,8,3,1,'#58a8a0');r(22,3,4,3,O);r(23,4,2,1,'#8cd0c4');
  for(const x of[6,37]){ov(x+2,12,4,1,O);ov(x+2,11,3,1,'#f4eee8');caja(x,7,5,5,'#ffffff');r(x+1,8,3,1,'#a9744a')}}]};
for(const[k,w,h,fn]of Object.values(P)){const a=sprite(w,h,()=>{ov(w/2|0,h-2,(w/2|0)-1,1,'rgba(56,34,30,.28)');fn()}),c=hoja(w*2,h*2),x=c.getContext('2d');x.imageSmoothingEnabled=false;x.drawImage(a,0,0,w*2,h*2);muebles[k]=c}}

// sala: suelo y paredes pintados de una vez. d = datos de SALAS
function sala(id,d){const W=d.w*32,H=d.h*32,casa=id=='casa'||id=='cuarto',calido=casa||d.vecino||id=='reposo'||id=='tienda',[px,py]=d.puerta;
 const c=sprite(W,H,()=>{
  if(id=='reposo'||id=='tienda'){for(let y=64;y<H;y+=32)for(let x=0;x<W;x+=32){const c=(x+y)%64;r(x,y,32,32,c?'#e2b27a':'#dcaa72');r(x,y,32,1,'#edc38e');r(x,y,1,32,'#edc38e');r(x,y+31,32,1,'#c99561');r(x+31,y,1,32,'#c99561');for(const k of[9,20])r(x+(c?5:13),y+k,13,1,'#d29e68')}}
  else if(calido){for(let y=64;y<H;y+=8){r(0,y,W,8,'#e0ac72');r(0,y,W,1,'#eec28a');r(0,y+7,W,1,'#b9825a');for(let x=(y*5)%48;x<W;x+=48)r(x,y,1,8,'#b9825a')}}
  else for(let y=64;y<H;y+=16)for(let x=0;x<W;x+=16){r(x,y,16,16,(x+y)%32?'#cfe0e4':'#e4eff0');r(x,y+15,16,1,'#a8c0c8');r(x+15,y,1,16,'#a8c0c8')}
  // pared del fondo
  r(0,0,W,64,calido?'#f4e3bd':'#d8e8ee');for(let x=8;x<W;x+=16)r(x,6,calido?6:1,48,calido?'#ecd5a8':'#c2d8e0');
  r(0,0,W,6,L);r(0,1,W,3,calido?MAD[2]:MET[1]);
  r(0,54,W,10,calido?MAD[2]:MET[2]);r(0,54,W,2,calido?MAD[3]:MET[3]);r(0,62,W,2,L);r(0,64,W,6,SOMBRA);
  if(id=='reposo'){r(0,0,W,42,'#f6e8c6');for(let x=12;x<W;x+=24)for(let y=12;y<36;y+=14)r(x+(y>20?12:0),y,2,2,'#e6cf9e');r(0,0,W,6,OS);r(0,1,W,3,MAD[2]);
   r(0,40,W,24,OS);r(0,41,W,4,MAD[3]);r(0,45,W,17,MAD[2]);for(let x=4;x<W;x+=28)caja(x,47,24,13,MAD[1],MAD[0]);r(0,64,W,8,SOMBRA);r(0,64,W,3,SOMBRA)}
  const ventana=x=>{caja(x,12,34,30,MAD[1]);r(x+3,15,28,24,'#7cc4e4');r(x+3,15,28,9,'#b8e6f6');ov(x+10,37,7,5,'#47a064');ov(x+24,38,8,6,'#5cae68');r(x+16,15,2,24,'#fff6e0');r(x+3,27,28,2,'#fff6e0');r(x-2,42,38,4,MAD[2]);
   if(casa)for(const i of[-3,30])r(x+i,10,7,30,'#ef7060'),r(x+i+2,10,2,30,'#ffa090')};
  const cuadro=x=>{caja(x,14,24,20,'#8a5a3c');r(x+3,17,18,14,'#b8e6f6');poly([[x+3,31],[x+10,21],[x+17,31]],'#5cae68');ov(x+17,21,2,2,'#ffd966')};
  if(id=='cuarto'){ventana(64);caja(20,14,20,26,'#fbf6ee');ov(30,24,6,6,'#ef7060');r(24,33,12,2,'#8393aa')}
  else if(casa){ventana(30);
   {const X=W-72;caja(X,4,66,62,'#2a1e1a',OS);
   ['#4a342a','#6b4634','#8a5a3c','#a9744a','#c9925c','#dca06a'].forEach((c,i)=>{const y=8+i*9,m=10-i;r(X+m,y,66-m*2,9,c);r(X+m,y,66-m*2,2,'#f0c48c');r(X+m,y+8,66-m*2,1,OS)});
   for(const x of[X+1,X+59]){caja(x,8,6,54,MAD[2],OS);r(x+1,10,2,50,MAD[3])}}}
  else if(id=='reposo'){ventana(14);ventana(240);
   caja(116,10,56,54,'#b9a58c',OS);for(let y=15;y<60;y+=7)for(let x=119+(y%2)*5;x<164;x+=12)r(x,y,8,4,'#d3c2a6');
   caja(112,8,64,8,MAD[2],OS);r(113,9,62,2,MAD[3]);caja(128,30,32,34,'#2a1e1a',OS);
   ov(144,54,10,8,'#ef7060');ov(144,56,7,7,'#f0a040');ov(144,58,4,5,'#ffd966');caja(131,58,26,5,MAD[0],OS)}
  else if(id=='tienda'){r(0,6,W,48,'#cfe3c4');for(let x=8;x<W;x+=16)r(x,6,6,48,'#bfd8b4');ventana(14);ventana(240);
   caja(104,10,80,36,'#c9925c',OS);r(106,12,76,2,'#f0c48c');for(const x of[118,144,170]){ov(x,29,9,9,OS);ov(x,29,8,8,'#9a5cc4');r(x-8,29,17,2,OS);ov(x,33,6,3,'#fbf6ee');ov(x,29,2,2,'#ffe27a')}}
  else if(d.vecino){ventana(14);ventana(240);cuadro(132)}
  else{cuadro(12);cuadro(316);ventana(70);ventana(250);caja(142,8,68,38,'#fbf6ee',MET[0]);for(const[x,y,w]of[[149,15,30],[149,21,44],[149,27,22]])r(x,y,w,2,'#8393aa');ov(194,34,6,6,'#8fe0b0');r(152,36,20,2,'#ef7060')}
  // alfombra, puerta y marco
  // cojines donde descansan las criaturas
  if(id=='lab'){const tapiz=(x,y,w,h)=>{caja(x,y,w,h,'#fbf6ee',OS);caja(x+4,y+4,w-8,h-8,'#5a9ad8','#2f5580');for(let j=y+10;j<y+h-8;j+=10)for(let i=x+10+((j-y)%20?5:0);i<x+w-8;i+=10)r(i,j,3,3,'#fbf6ee8c')};tapiz(144,128,64,144)}
  if(id=='reposo'){const tapiz=(x,y,w,h)=>{caja(x,y,w,h,'#fbf6ee',OS);caja(x+4,y+4,w-8,h-8,'#c25a58','#8a3a3c');for(let j=y+10;j<y+h-8;j+=10)for(let i=x+10+((j-y)%20?5:0);i<x+w-8;i+=10)r(i,j,3,3,'#fbf6ee8c')};tapiz(128,202,32,84);for(const x of[32,160]){caja(x,108,96,36,'#fbf6ee',OS);caja(x+4,112,88,28,'#5a9ad8','#2f5580')}}
  if(id=='reposo')for(let i=0;i<6;i++){const x=i,cx=[1,2,3,5,6,7][i]*32+16,cy=126;ov(cx,cy+5,15,7,SOMBRA);ov(cx,cy+1,15,10,OS);ov(cx,cy+1,14,9,MAD[2]);for(let k=-10;k<=10;k+=5)r(cx+k,cy+4,2,5,MAD[1]);ov(cx,cy-2,12,6,OS);ov(cx,cy-2,11,5,['#e07060','#e0a850','#6a9ad0'][x%3]);ov(cx-3,cy-4,5,2,'#fff6')}
  if(id=='tienda'){const x=128,y=202;caja(x,y,32,84,'#fbf6ee',OS);caja(x+4,y+4,24,76,'#5cae68','#2f6a44');for(let j=y+10;j<y+76;j+=10)for(let i=x+10+((j-y)%20?5:0);i<x+24;i+=10)r(i,j,3,3,'#fbf6ee8c')}
  const tapiz=(x,y,w,h,c,c2)=>{caja(x,y,w,h,'#fbf6ee',OS);caja(x+4,y+4,w-8,h-8,c,c2);for(let j=y+10;j<y+h-8;j+=10)for(let i=x+10+((j-y)%20?5:0);i<x+w-8;i+=10)r(i,j,3,3,'#fbf6ee8c')};
  if(id=='casa')tapiz(72,108,144,96,'#c25a58','#8a3a3c');if(id=='cuarto')tapiz(96,108,112,96,'#5a9ad8','#2f5580');if(d.tapiz)tapiz(80,108,128,96,...d.tapiz);
  if(casa&&d.alfombra&&id=='casa'){const x=d.alfombra[0]*32-4,y=d.alfombra[1]*32+8;caja(x,y,40,20,'#c9925c',OS);for(let i=3;i<18;i+=4)r(x+3,y+i,34,2,'#a9744a');caja(x+6,y+5,28,10,'#f4c890',MAD[1])}
  else if(d.alfombra&&id!='cuarto'&&id!='reposo'&&id!='tienda'){const x=d.alfombra[0]*32-16,y=d.alfombra[1]*32+2;caja(x,y,64,26,'#5a9ad8','#2f5580');caja(x+4,y+4,56,18,'#fbf6ee','#2f5580');r(x+8,y+8,48,10,'#5a9ad8')}
  for(const x of[0,W-5])r(x,64,5,H-64,L),r(x?x:1,64,4,H-64,calido?MAD[1]:MET[1]);
  r(0,H-7,W,7,L);r(1,H-6,W-2,4,calido?MAD[1]:MET[1]);
  const dx=px*32,dy=py*32;
  if(id=='cuarto'){caja(dx-12,dy-4,56,36,'#2a1e1a',OS);['#dca06a','#c9925c','#a9744a','#8a5a3c','#6b4634'].forEach((c,i)=>{const y=dy-2+i*7,m=i;r(dx-6+m,y,44-m*2,7,c);r(dx-6+m,y,44-m*2,1,'#f0c48c')});
   for(const x of[dx-13,dx+39]){caja(x,dy-2,6,36,MAD[2],OS);r(x+1,dy,2,32,MAD[3])}}
  else{r(dx-2,dy+22,36,10,L);r(dx+1,dy+23,30,9,'#b8e6f6');caja(dx+3,dy+12,26,11,'#c9925c');for(let x=dx+7;x<dx+26;x+=5)r(x,dy+15,2,5,MAD[0])}
  if(id!='reposo'&&id!='tienda'){planta(17,H-10);planta(W-17,H-10)}});
 return c}

function agua(c,ms){for(let i=0;i<60;i++){const x=(i*137+ms/(i%3?70:45))%496-8|0,y=429+(i*29)%42+(Math.sin(ms/400+i)>.6?1:0),w=5+i*7%9;
 if((x+w>216&&x<264)||(x+w>354&&x<384&&y>442&&y<474))continue;c.fillStyle=i%4?'#b8ecf6':'#6cbcdc';c.fillRect(x*2,y*2,w*2,2)}}
// ---------- vecinos de espaldas y de lado, para que se giren al hablarles ----------
const espejo=b=>{const c=hoja(b.width,b.height),k=c.getContext('2d');k.translate(b.width,0);k.scale(-1,1);k.drawImage(b,0,0);return c};
function detras(id){const[cab,cue,col]=GENTE[id],P={...BASE,...col};
 const cabeza=fino(CABEZA[cab]).map(f=>f.replace(/[wi]/g,'h').replace(/p/g,'a')),cara=fino(CARA).map((f,i)=>i<7?f.replace(/[pewqkm]/g,'a'):f),
  cuerpo=alto(CUERPO[cue]).map((f,i)=>i<7?f.replace(/[WqR]/g,'J'):f);
 let filas=[...cabeza,...cara,...cuerpo];if(GENTE[id][3]=='peque')filas=filas.filter((_,i)=>![22,30,34].includes(i));
 return volumen(sprite(28,filas.length,()=>{filas.forEach((f,y)=>[...f].forEach((ch,x)=>{if(P[ch]){r(x+2,y,1,1,P[ch]);r(25-x,y,1,1,P[ch])}}));
  if(cab=='largo'){r(6,8,16,17,P.a);r(8,8,4,15,P.c)}
  if(cab=='mono')ov(14,4,4,3,P.a)}))}
function costado(id){const[cab,cue,col,extra]=GENTE[id],P={...BASE,...col}; // mira a la derecha
 const c=volumen(sprite(28,39,()=>{
  // piernas y zapatos
  if(cue=='falda'){r(11,31,3,5,P.p);r(15,31,3,5,P.p)}else{r(10,29,5,8,P.N);r(14,29,5,8,cue=='bata'?P.n:P.N)}
  r(9,36,7,3,P.T);r(10,36,5,2,P.u);r(14,36,7,3,P.T);r(15,36,5,2,P.u);
  // cuerpo
  r(9,19,11,11,P.j);r(10,20,9,10,P.J);
  if(cue=='falda'){poly([[9,27],[19,27],[22,32],[7,32]],P.N);r(10,28,9,3,P.n)}
  if(cue=='bata'){r(9,27,11,7,P.j);r(10,27,9,6,P.J);r(17,20,2,13,P.R)}
  r(12,21,4,8,P.j);r(13,21,2,7,P.K);r(12,29,3,2,P.p);
  // cabeza y pelo
  r(8,9,12,9,P.s);r(9,9,10,8,P.p);r(20,13,1,2,P.p);r(16,11,2,3,P.e);r(17,11,1,1,P.w);r(17,15,2,1,P.m);r(14,14,2,2,P.k);
  r(8,4,12,6,P.o);r(9,5,11,5,P.a);r(12,5,5,2,P.c);r(7,7,6,11,P.o);r(8,8,5,9,P.a);r(12,13,2,3,P.q);
  if(cab=='largo'){r(6,9,7,16,P.o);r(7,10,5,14,P.a);r(8,11,2,11,P.c)}
  if(cab=='mono'){ov(8,5,4,4,P.o);ov(8,5,3,3,P.a)}
  if(extra=='gafas'){r(14,10,6,1,'#4a3a44');r(14,14,6,1,'#4a3a44');r(14,10,1,5,'#4a3a44');r(19,10,1,5,'#4a3a44');r(11,11,3,1,'#4a3a44')}
 }));
 if(extra!='peque')return c;
 const m=hoja(28,36),k=m.getContext('2d');let n=0;for(let y=0;y<39;y++)if(![22,30,34].includes(y))k.drawImage(c,0,y,28,1,0,n++,28,1);return m}
muebles.banco_i=espejo(muebles.banco_r);muebles.banco_i.pix=true;
// el resto de muebles con la misma receta; cada uno conserva su ancho y la orientacion que tenia
{const O='#383850',MAD=['#6b4634','#8a5a3c','#bd7c4a','#dca06a','#f0c48c'],MET=['#3a4466','#5a6488','#8c9cc0','#c8d4e8','#eef4f8'],
 BL=['#a8a0b0','#d0c8d4','#ece6ea','#ffffff'],AZ=['#203860','#3870b0','#5090d0','#98d0f0'],TE=['#22503a','#317548','#4c9c5a','#76c47a','#a8e098'],
 VID='#cfeef8',LIQ=['#58c878','#e86880','#eeb044','#a878d8'],S1='rgba(30,20,50,.22)',S2='rgba(30,20,50,.38)';
const caja=(x,y,w,h,c,o=O)=>{r(x+1,y,w-2,h,o);r(x,y+1,w,h-2,o);r(x+1,y+1,w-2,h-2,c)};
const mueble3=(x,y,w,f,h,pat=true)=>{r(x+1,y+f+h,w,2,S1);r(x+w,y+f,2,h,S1);
 caja(x,y,w,f+2,MAD[3]);r(x+1,y+1,w-2,1,MAD[4]);caja(x,y+f,w,h,MAD[2]);r(x+1,y+f+1,w-2,1,MAD[0]);r(x+1,y+f+2,1,h-3,MAD[3]);r(x+w-2,y+f+2,1,h-3,MAD[1]);
 if(pat)for(const a of[x+1,x+w-4])r(a,y+f+h,3,2,O)};
const puerta=(x,y,w,h)=>{caja(x,y,w,h,MAD[3],MAD[0]);r(x+1,y+1,w-2,1,MAD[4]);r(x+(w>>1)-1,y+2,3,1,'#f8d048')};
const tablero=(x,y,w,h,k)=>{caja(x,y,w,h,MAD[2]);r(x+1,y+1,w-2,k,MAD[4]);r(x+1,y+1+k,w-2,1,MAD[0]);r(x+1,y+2+k,1,h-3-k,MAD[3]);r(x+w-2,y+2+k,1,h-3-k,MAD[1])};
const patas=(a,b,y)=>{for(const x of[a,b])caja(x,y,4,4,MAD[1])};
const asiento=(x,y,w,f,g_)=>{r(x+2,y+f+g_,w-2,2,S1);caja(x,y,w,f,MAD[3]);r(x+1,y+1,w-2,1,MAD[4]);caja(x,y+f-1,w,g_,MAD[1]);r(x+1,y+f,w-2,1,MAD[2])};
const cojin=(x,y,w,h)=>{caja(x,y,w,h,TE[2],TE[0]);r(x+2,y+1,w-4,2,TE[3]);r(x+1,y+2,1,h-4,TE[3]);r(x+1,y+h-3,w-2,2,TE[1])};
const rulo=(x,y,w,h,f)=>{caja(x,y,w,h,TE[2],TE[0]);r(x+2,y+1,w-4,1,TE[4]);r(x+1,y+2,w-2,2,TE[3]);if(f){r(x+1,y+h-f,w-2,f-1,TE[1]);r(x+1,y+h-f,w-2,1,TE[0])}};
const frasco=(x,y,c)=>{r(x+1,y,3,2,MAD[1]);caja(x,y+2,5,7,VID);r(x+1,y+5,3,3,c);r(x+1,y+3,1,4,'#fff')};
const matraz=(x,y,c)=>{caja(x+2,y,4,6,VID);ov(x+4,y+8,4,3,O);ov(x+4,y+8,3,2,VID);r(x+2,y+8,5,2,c);r(x+3,y+1,1,6,'#fff')};
const base=(x,y,w,f,h)=>{caja(x,y,w,f,MET[2]);r(x+1,y+1,w-2,1,MET[4]);caja(x,y+f-1,w,h,MET[1]);r(x+1,y+f,w-2,1,MET[0])};
const teclado=(x,y,w,h)=>{caja(x,y,w,h,MET[3]);for(let i=x+2;i<x+w-2;i+=2)r(i,y+1,1,h-3,MET[1])};
// armario de w de ancho: tapa y frente; dentro(y) pinta lo que va en cada hueco
const armario=(w,dentro)=>{mueble3(1,1,w-2,5,28);dentro(w)};
const baldas=(w,fn)=>{for(let k=0;k<2;k++){const y=8+k*13;r(3,y,w-6,10,'#3e2620');for(let i=0,x=4;x+5<w-3;i++,x+=6)fn(x,y+1,i+k);r(2,y+10,w-4,1,MAD[4])}};
const mostrador=(w,extra)=>{mueble3(1,2,w-2,5,9,false);for(let x=4;x+12<w-3;x+=15)puerta(x,10,12,6);extra(w)};
const nuevo_=(k,h,fn)=>{const W=muebles[k].width,w=W/2,a=sprite(w,h,()=>fn(w)),c=hoja(W,h*2),x=c.getContext('2d');x.imageSmoothingEnabled=false;x.drawImage(a,0,0,W,h*2);muebles[k]=c};
nuevo_('cocina',36,w=>{mueble3(1,10,w-2,11,13);for(const x of[3,18,33])puerta(x,23,12,10);for(const x of[9,21]){ov(x,16,4,2,MET[0]);ov(x,16,2,1,'#d86050')}
 caja(30,12,14,8,MET[3]);r(32,14,10,4,AZ[2]);r(36,8,2,6,MET[1]);r(36,8,6,2,MET[2]);ov(9,6,6,3,O);ov(9,6,5,2,'#f8a888');caja(3,6,13,8,'#d86050');r(5,7,2,5,'#f8a888');r(8,2,3,2,O)});
nuevo_('tele_f',34,w=>{const c=w>>1;mueble3(1,20,w-2,5,7);puerta(3,26,11,5);puerta(w-14,26,11,5);caja(c-3,18,6,6,MET[1]);caja(c-13,2,26,18,MET[0]);r(c-11,4,22,14,AZ[2]);r(c-11,4,22,3,AZ[3]);r(c-9,8,6,2,MET[4])});
nuevo_('cama_v',40,w=>{r(3,36,w-4,3,S1);for(const x of[2,w-5])caja(x,34,4,5,MAD[1]);tablero(1,1,w-2,13,3);r(4,7,w-8,4,MAD[1]);r(4,7,w-8,1,MAD[0]);
 caja(2,11,w-4,20,BL[2]);r(3,12,w-6,2,S2);r(3,14,w-6,1,S1);caja(6,13,w-12,7,BL[2],BL[0]);r(8,14,w-16,2,BL[3]);
 caja(2,20,w-4,11,'#d86050');r(3,21,w-6,2,BL[3]);r(3,23,w-6,1,'#a84048');r(3,24,1,6,'#f8a888');r(w-5,24,2,6,'#a84048');tablero(1,29,w-2,8,2)});
nuevo_('pc',36,w=>{const c=w>>1;mueble3(1,17,w-2,8,8);puerta(w-11,26,9,6);caja(c-9,2,18,14,MET[2]);r(c-7,4,14,9,AZ[2]);r(c-7,4,14,2,AZ[3]);caja(c-2,15,4,5,MET[1]);teclado(c-8,20,16,4)});
nuevo_('consola',20,w=>{mueble3(1,9,w-2,5,4);caja(3,5,w-6,7,MET[1]);r(4,6,w-8,1,MET[3]);r(w-7,9,2,1,'#f8d048');r(5,9,3,1,'#d86050')});
nuevo_('frascos',38,w=>armario(w,()=>baldas(w,(x,y,i)=>frasco(x,y,LIQ[i%4]))));
nuevo_('estante',38,w=>armario(w,()=>baldas(w,(x,y,i)=>{for(let k=0;k<2;k++){const h=6+(i+k)%3,C=['#d86050',AZ[2],'#eeb044','#60a860'][(i+k*2)%4];r(x+k*3,y+9-h,3,h,C);r(x+k*3,y+9-h,3,1,O)}})));
nuevo_('botiquin',38,w=>armario(w,()=>{const c=w>>1;puerta(3,8,c-4,24);puerta(c+1,8,c-4,24);caja(c-5,13,10,10,'#fff');r(c-2,15,4,6,'#d86050');r(c-3,16,6,4,'#d86050')}));
nuevo_('vitrina',36,w=>{mueble3(1,1,w-2,5,26);for(let k=0;k<2;k++){caja(3,8+k*11,w-6,11,VID);for(let i=0;8+i*9<w-5;i++){ov(8+i*9,15+k*11,3,2,O);ov(8+i*9,15+k*11,2,1,LIQ[(i+k)%4])}r(5,9+k*11,1,8,'#fff')}});
nuevo_('tanque',38,w=>{const c=w>>1;r(c-8,35,19,2,S1);base(c-10,27,20,4,7);caja(c-8,4,16,24,'#58c878');r(c-6,6,2,20,'#b8f0c8');r(c+5,6,2,20,'#389858');for(const[a,b]of[[-3,22],[2,17],[0,11]])r(c+a,b,2,2,'#e8fff0');base(c-9,1,18,3,4);r(c-2,32,4,1,'#f8d048')});
nuevo_('matraces',30,w=>{mueble3(0,10,w-1,7,9);matraz(5,3,LIQ[0]);matraz(17,2,LIQ[1]);frasco(29,4,LIQ[2]);frasco(37,4,LIQ[3]);for(const x of[4,32])puerta(x,19,12,6)});
nuevo_('mesa',28,w=>{patas(3,w-7,19);asiento(0,6,w-1,11,4);for(const x of[6,29]){caja(x,7,10,8,'#fff');r(x+2,9,6,1,MET[1]);r(x+2,11,5,1,MET[1])}frasco(20,4,LIQ[2])});
nuevo_('incubadora',30,w=>{r(4,27,w-4,2,S1);base(1,13,w-2,8,9);for(const cx of[9,w-9]){ov(cx,10,7,7,O);ov(cx,10,6,6,VID);r(cx-4,6,2,5,'#fff');ov(cx,12,3,4,'#d8a860');ov(cx,12,2,3,'#f8f0e0')}r(7,23,3,2,'#58c878');r(12,23,3,2,'#f8d048')});
nuevo_('micro',26,w=>{mueble3(1,14,w-4,4,5);base(3,12,9,3,3);r(8,4,2,9,MET[1]);caja(5,2,4,10,MET[3]);r(5,0,4,3,O);caja(4,10,7,2,MET[2])});
nuevo_('barra_l',18,w=>mostrador(w,()=>{ov(11,5,5,2,O);ov(11,5,4,1,'#d86050');r(10,1,3,2,O);caja(w-18,2,11,5,'#fff');r(w-13,3,1,3,MET[2])}));
nuevo_('barra_t',18,w=>mostrador(w,()=>{caja(8,0,11,6,MET[2]);r(10,1,7,2,'#8fe0b0');for(const x of[w-19,w-10]){ov(x,4,4,3,O);ov(x,4,3,2,'#9a5cc4');r(x-1,0,2,2,'#f8d048')}}));
nuevo_('cajas',26,w=>{const c=w>>1;mueble3(c-7,11,14,5,8,false);mueble3(c-5,2,10,4,7,false);r(c-1,6,2,11,MAD[1]);r(c-1,15,2,9,MAD[1])});
nuevo_('portilla',18,w=>{const c=w>>1;caja(c-8,2,3,15,MAD[1]);caja(c+5,2,3,15,MAD[1]);for(const x of[c-5,c-2,c+2])caja(x,4,4,11,MAD[2]);r(c-5,7,10,2,MAD[3])});
nuevo_('comedor',36,w=>{const silla=(y,m)=>{const X=(a,b)=>m?w-a-b:a;caja(X(2,3),y+10,3,4,MAD[1]);caja(X(10,3),y+10,3,4,MAD[1]);asiento(X(2,11),y+4,11,6,3);caja(X(1,4),y,4,12,MAD[2]);r(X(2,2),y+1,2,2,MAD[4])};
 patas(15,w-19,28);for(const y of[3,18]){silla(y,false);silla(y,true)}asiento(13,7,w-26,20,4);r(15,9,1,8,MAD[4]);ov(w>>1,16,5,3,O);ov(w>>1,16,4,2,'#f4eee8');ov(w>>1,15,2,1,'#d86050')});
nuevo_('banco_r',34,w=>{for(const y of[0,16]){patas(2,w-4,y+13);cojin(5,y+5,w-6,9);rulo(1,y,6,15,4);rulo(4,y+10,w-5,7,3)}});
muebles.banco_i=espejo(muebles.banco_r);muebles.banco_i.pix=true
// objetos propios de cada casa: lo que dice el texto es lo que se ve (ancho en casillas, medio alto)
const obj=(k,cas,h,fn)=>{muebles[k]={width:cas*32};nuevo_(k,h,fn)};
const mesa_=w=>{patas(3,w-7,19);asiento(0,4,w-1,13,4)};
obj('mapa',3,28,w=>{mesa_(w);caja(6,4,36,14,'#f0dcae');r(8,6,32,10,'#8cc4e0');for(const[x,y,a,b]of[[9,7,7,5],[29,9,9,6]]){r(x,y,a,b,'#d8c078');r(x+1,y+1,a-2,b-2,'#78b878')}
 for(const x of[18,21,24,27])r(x,10,2,1,'#b04030');for(const[x,y]of[[21,13],[25,7],[24,14]]){r(x,y,3,2,O);r(x+1,y,1,1,'#b8b0c8')}r(33,11,3,3,'#e85060');r(6,4,2,14,'#c8a870');r(40,4,2,14,'#c8a870')});
obj('plano',3,28,w=>{mesa_(w);caja(7,3,34,15,'#3a68a8');r(20,6,6,11,'#e8f0f8');r(21,7,4,9,'#3a68a8');r(19,5,8,2,'#e8f0f8');r(22,3,2,2,'#e8f0f8');r(21,11,4,1,'#e8f0f8');for(const y of[7,10,13]){r(10,y,7,1,'#a8c8e8');r(30,y,8,1,'#a8c8e8')}ov(23,6,4,3,'#e8506055')});
obj('radio',2,30,w=>{mueble3(1,17,w-2,5,7);puerta(4,24,10,4);puerta(w-14,24,10,4);caja(5,5,22,13,'#a86848');r(7,7,18,2,'#c89060');for(let y=10;y<16;y+=2)r(8,y,9,1,O);ov(21,12,3,3,O);ov(21,12,2,2,'#f8d048');r(8,1,1,4,MET[2]);r(8,1,6,1,MET[2])});
obj('redes',1,22,w=>{r(2,19,13,2,S1);caja(1,10,14,10,'#b88850');for(const x of[4,8,11])r(x,11,1,8,'#8a5c3a');r(2,5,12,7,'#5a7a78');for(const x of[4,7,10])r(x,5,1,7,'#a8c8c0');r(2,8,12,1,'#a8c8c0');for(const x of[3,10]){ov(x,5,2,2,O);ov(x,5,1,1,'#e85060')}});
obj('cabos',1,22,w=>{r(2,19,13,2,S1);for(const y of[16,12,8]){ov(8,y,7,4,O);ov(8,y,6,3,'#c8a868');ov(8,y-1,3,1,'#8a6c40')}r(12,4,2,5,MET[2]);r(10,3,5,2,MET[3])});
const concha=(x,y,c)=>{for(const[d,a,w]of[[2,1,3],[3,0,5],[4,0,5],[5,0,5],[6,1,3],[7,2,1],[8,1,3]]){r(x+a,y+d-1,w+2,1,O);r(x+a+1,y+d,w,1,c)}r(x+1,y+1,5,1,O);for(const i of[2,4])r(x+i,y+3,1,3,'#a8604c')};
obj('conchas',2,38,w=>armario(w,()=>baldas(w,(x,y,i)=>concha(x-1,y,['#f8a890','#f8d0a0','#e87860','#f4b8c8'][i%4]))));
obj('repuestos',2,38,w=>armario(w,()=>baldas(w,(x,y,i)=>{if(i%2){ov(x+3,y+5,3,3,O);ov(x+3,y+5,2,2,'#ffe27a');r(x+2,y+8,3,2,MET[2])}else{ov(x+3,y+5,3,4,O);ov(x+3,y+5,2,3,'#b8e6f6');r(x+2,y+3,1,3,'#fff')}})));
obj('fotos',2,32,w=>{mueble3(1,17,w-2,5,9);puerta(4,24,11,6);puerta(w-15,24,11,6);for(const[x,y,a,b]of[[3,6,8,11],[12,9,8,8],[21,4,8,13]]){caja(x,y,a,b,'#c89040');r(x+2,y+2,a-4,b-4,'#f4e8d0');ov(x+a/2|0,y+4,1,1,'#8a5c3a');r(x+2,y+b-4,a-4,2,'#7090b0')}});
obj('mareas',2,34,w=>{for(const x of[5,25])caja(x,22,3,11,MAD[1]);r(3,31,27,2,S1);caja(2,3,28,21,'#f4eee8');r(4,5,24,3,'#3a68a8');for(const y of[11,15,19]){for(let x=5;x<19;x+=4)r(x,y,3,1,'#4a90c8');r(21,y,6,1,O)}r(4,17,24,1,'#e85060')});
obj('semillero',3,28,w=>{mesa_(w);for(const x of[5,15,25,35]){r(x,5,8,3,O);r(x+1,6,6,2,'#d08050');r(x+1,8,6,8,O);r(x+2,8,4,7,'#b86840');r(x+2,6,4,1,'#5a3a28')}r(11,15,3,2,'#e8d8a0');r(31,14,3,2,'#e8d8a0')});
const tiesto=()=>{r(2,28,13,2,S1);r(3,19,11,3,O);r(4,20,9,2,'#e09060');r(4,22,9,8,O);r(5,22,7,7,'#b86840')};
const hoja_=(x,y,rx,ry)=>{ov(x,y,rx+1,ry+1,O);ov(x,y,rx,ry,'#2f7a58');ov(x-1,y-1,rx-1,ry-1,'#4ca866')};
obj('limonero',1,31,w=>{tiesto();r(7,13,2,7,MAD[1]);hoja_(8,9,6,7);for(const[x,y]of[[4,8],[10,5],[11,12],[6,13]]){r(x,y,3,3,'#f8d830');r(x,y,1,1,'#fff6a0')}});
obj('helecho',1,31,w=>{tiesto();for(const[x,h]of[[2,7],[5,13],[8,16],[11,13],[14,7]]){r(x-1,20-h,3,h,'#1f5c46');r(x,20-h,1,h,'#5cbc74');for(let y=22-h;y<19;y+=3){r(x-2,y,2,1,'#3a9060');r(x+2,y,2,1,'#3a9060')}}});
const flores=c=>w=>{tiesto();hoja_(8,15,6,4);for(const[x,y]of[[4,10],[9,7],[12,12],[7,14]]){ov(x,y,2,2,O);ov(x,y,1,1,c);r(x,y,1,1,'#fff6a0')}};
obj('flor_m',1,31,flores('#a868d8'));obj('flor_a',1,31,flores('#f8d048'));obj('geranio',1,31,flores('#e85060'));
// variantes: el mueble de siempre con lo que lo hace distinto
const con=(k,base,fn)=>{const b=muebles[base],c=hoja(b.width,b.height),x=c.getContext('2d');x.imageSmoothingEnabled=false;x.drawImage(b,0,0);const P=(a,b_,cc,d,col)=>{x.fillStyle=col;x.fillRect(a*2,b_*2,cc*2,d*2)};fn(P,b.width/2);muebles[k]=c};
con('cama_p','cama_v',(P,w)=>{const c=w>>1;P(c-4,16,8,9,O);P(c-3,17,6,7,'#c08850');P(c-5,14,3,3,O);P(c+2,14,3,3,O);P(c-4,15,1,1,'#c08850');P(c+3,15,1,1,'#c08850');P(c-2,19,1,1,O);P(c+1,19,1,1,O);P(c-1,21,2,2,'#f0c890')});
con('galletas','comedor',(P,w)=>{const c=w>>1;P(c-8,12,16,9,O);P(c-7,13,14,7,'#f4eee8');for(const[a,b]of[[-6,14],[-1,13],[3,15],[-3,17]]){P(c+a,b,4,3,'#b87830');P(c+a+1,b+1,1,1,'#5a3418')}})}

const vistas=Object.fromEntries(Object.keys(vecinos).map(id=>{const d=costado(id);return[id,{frente:vecinos[id],espalda:detras(id),der:d,izq:espejo(d)}]}));
// Casa de Reposo: posada de piedra, teja roja, chimenea, puerta doble y farolillo
const posada=()=>sprite(132,112,()=>{const T=ROJO;
 r(12,103,112,8,SOMBRA);r(114,58,14,46,SOMBRA);
 // chimenea
 r(92,4,18,30,'#5d4650');r(93,5,16,28,'#a9989c');r(93,5,6,28,'#c9babb');for(let y=11;y<32;y+=7)r(93,y,16,1,'#8a7880');r(89,1,24,6,'#5d4650');r(90,2,22,4,'#d8c4bc');
 // tejado de tejas
 poly([[2,56],[22,14],[110,14],[130,56]],T[0]);poly([[5,54],[23,16],[109,16],[127,54]],T[2]);
 for(let f=0;f<6;f++){const y=20+f*6,a=20-f*3,b=112+f*3;r(a,y+4,b-a,2,T[3]);for(let x=a+(f%2)*5;x<b;x+=10)r(x,y,1,5,T[4]),r(x+1,y,4,1,T[1])}
 r(22,12,88,5,T[0]);r(23,13,86,2,T[5]);r(2,54,128,4,T[0]);r(4,54,124,2,T[3]);
 // muros de piedra y vigas
 r(10,58,112,46,'#5d4650');r(11,58,110,45,'#d8c4bc');
 for(let y=60,f=0;y<100;y+=9,f++){r(11,y+8,110,1,'#a9989c');for(let x=14+(f%2)*9;x<120;x+=18)r(x,y,1,8,'#a9989c')}
 r(11,58,110,4,SOMBRA);for(const x of[10,40,88,117])r(x,58,5,46,'#6b4634'),r(x+1,58,1,46,'#9a6a46');
 // ventanas con flores
 for(const x of[18,95]){r(x,66,20,20,'#4a2f28');r(x+2,68,16,16,'#ffd470');r(x+2,68,16,5,'#ffe9a8');r(x+9,68,2,16,'#4a2f28');r(x+2,75,16,2,'#4a2f28');
  r(x-2,86,24,7,'#8a5a3c');r(x-1,87,22,2,'#bd7c4a');for(let i=0;i<5;i++)ov(x+2+i*4,85,2,2,i%2?'#ef7060':'#ffd966')}
 // puerta doble con arco
 ov(58,73,19,13,'#4a2f28');r(39,73,39,31,'#4a2f28');ov(58,74,16,11,'#a4663e');r(42,74,33,30,'#a4663e');r(42,74,15,30,'#bd7c4a');r(58,64,1,40,'#4a2f28');
 r(52,86,3,5,'#ffd966');r(62,86,3,5,'#ffd966');for(const x of[46,50,66,70])r(x,70,1,34,'#7d4a30');
 r(36,103,45,5,'#8a7880');r(37,103,43,2,'#d4c8c6');
 // farolillo de letrero
 r(78,62,10,2,'#4a2f28');r(84,64,1,4,'#4a2f28');r(80,68,10,12,'#4a2f28');r(82,70,6,8,'#ffb03a');r(83,72,3,4,'#fff0b0');r(79,67,12,2,'#c2503c')});
// ---------- Brasal ----------
const brasal=(()=>{const W=22,H=18,G=Array.from({length:H},(_,y)=>Array.from({length:W},(_,x)=>x==0||x==W-1||y==0||y==H-1?'T':'.'));
 const tapa=(c,x0,y0,x1,y1)=>{for(let y=y0;y<=y1;y++)for(let x=x0;x<=x1;x++)G[y][x]=c},cosas=[],pon=(c,x,b)=>cosas.push([c,x,b]);
 // estilo de Faroluz: se dibuja a 16 px por casilla y se amplia x2, con contorno y colores planos
 const O='#383850';
 const doble=(w,h,fn)=>{const a=sprite(w,h,fn),c=hoja(w*2,h*2),x=c.getContext('2d');x.imageSmoothingEnabled=false;x.drawImage(a,0,0,w*2,h*2);return c};
 const bloque=(x,y,w,h,c,o=O)=>{r(x+1,y,w-2,h,o);r(x,y+1,w,h-2,o);r(x+1,y+1,w-2,h-2,c)};
 const ventana=(x,y,w)=>{bloque(x,y,w,12,'#e8e8f0');for(let i=x+2;i<x+w-3;i+=5){r(i,y+2,4,8,'#7cc4e4');r(i,y+2,4,3,'#b8e6f6')}};
 // tejado visto desde arriba: faldon claro, lomas de teja y alero
 const tejado=(w,h,[borde,claro,medio,sombra])=>{bloque(1,1,w-2,h,medio,borde);r(3,2,w-6,2,claro);for(let y=7;y<h-2;y+=5){r(2,y,w-4,1,sombra);for(let x=4+(y%10?4:0);x<w-3;x+=8)r(x,y+1,1,4,sombra);r(2,y+1,w-4,1,claro+'88')}r(2,h-2,w-4,2,sombra)};
 // ventana pequeña con flores
 const jardinera=x=>{bloque(x,33,9,9,'#f8f0e0');r(x+2,35,5,5,'#7cc4e4');r(x+2,35,5,2,'#b8e6f6');r(x+4,35,1,5,'#f8f0e0');bloque(x-1,41,11,3,'#885030');for(let i=x+1;i<x+8;i+=3)r(i,40,2,2,i%2?'#e85060':'#f8d048')};
 const casa_=(col,fila,T,letrero)=>{pon(doble(56,50,()=>{r(5,46,50,4,'#58a888');
   bloque(5,26,46,22,'#f0d078');for(let y=30;y<43;y+=3)for(let x=8+y%2;x<49;x+=3)r(x,y,1,1,'#d8a850');r(6,43,44,4,'#98b0c8');r(6,43,44,1,'#c8d8e8');
   tejado(56,30,[T[0],T[1],T[2],T[3]]);jardinera(10);jardinera(37);
   r(22,33,12,2,T[0]);bloque(24,35,8,13,'#a86848');r(26,37,4,10,'#c08860');r(27,38,2,2,'#b8e6f6');r(29,42,1,2,'#f8e070');r(23,47,10,2,'#c8d8e8');
   if(letrero){bloque(20,17,16,11,'#f8f0d0');letrero()}}),col*32+16-56,(fila+1)*32+2);tapa('x',col-1,fila-2,col+1,fila)};
 // Casa de Reposo: piedra clara, puerta doble en arco y farolillo
 pon(doble(56,56,()=>{r(5,52,50,4,'#58a888');bloque(40,1,8,14,'#a8a0a8');r(39,1,10,3,O);
   bloque(5,28,46,26,'#e0d8d0');for(let y=33;y<52;y+=5){r(6,y,44,1,'#b8b0b0');for(let x=9+(y%10?5:0);x<49;x+=10)r(x,y-4,1,4,'#b8b0b0')}
   tejado(56,32,['#803040','#f8a888','#d86050','#a84048']);
   bloque(22,39,12,15,'#a86848');r(24,38,8,2,O);r(28,41,1,12,O);for(const x of[24,30])r(x,42,2,9,'#c08860');r(26,46,1,2,'#f8e070');r(30,46,1,2,'#f8e070');
   for(const x of[10,37]){bloque(x,39,9,9,'#f8f0e0');r(x+2,41,5,5,'#7cc4e4');r(x+2,41,5,2,'#b8e6f6');r(x+4,41,1,5,'#f8f0e0');bloque(x-1,47,11,3,'#885030');for(let i=x+1;i<x+8;i+=3)r(i,46,2,2,i%2?'#e85060':'#f8d048')}
   bloque(34,31,5,6,'#7cc4e4')}),5*32+16-56,7*32+2);tapa('x',4,4,6,6);G[6][5]='H';
 const signo=()=>{ov(28,22,4,4,'#b07420');ov(28,22,3,3,'#ffd470');r(27,20,2,5,'#b07420')};
 casa_(16,6,['#7a4a1e','#ffd470','#eeb044','#d49430'],signo);G[6][16]='M';
 casa_(4,15,['#803040','#f8a888','#d86050','#a84048']);casa_(11,15,['#203860','#98d0f0','#5090d0','#3870b0']);casa_(17,15,['#285038','#a8e098','#60a860','#408848']);
 const puertasBr=[[4,15,'pescador'],[11,15,'farero'],[17,15,'jardinera']];
 // faro apagado: la misma receta que la fuente (piedra redonda, contorno, luz por la izquierda)
 pon(doble(36,76,()=>{const cx=18;ov(cx,71,17,5,'#58a888');
   // zocalo de piedra, como el pilon
   ov(cx,68,16,6,O);ov(cx,68,15,5,'#8c86a0');ov(cx,65,16,5,O);ov(cx,65,15,4,'#d8d0d8');ov(cx-3,64,9,2,'#e8e0e8');
   for(let x=7;x<31;x+=6)r(x,68+Math.round(3*Math.sin((x-3)/30*Math.PI)),1,3,'#706a88');
   // torre redonda, mas ancha abajo, con las franjas curvas
   const BL=['#ffffff','#f4eee8','#c8c0c8','#a8a0a8'],RO=['#f88878','#d86050','#a84048','#803040'];
   for(let x=-11;x<=11;x++)for(let y=22;y<=68;y++){const w=7.5+3*Math.min(1,Math.max(0,(y-24)/40)),u=x/w;if(Math.abs(u)>1)continue;const q=Math.sqrt(1-u*u),fin=61+Math.round(4*q);if(y>fin)continue;
    const n=u<-.55?0:u<.2?1:u<.65?2:3,roja=((y-Math.round(3*q)-20)/9|0)%2==1;r(cx+x,y,1,1,(roja?RO:BL)[n]);
    if(Math.abs(x)>=w-1||y==fin)r(cx+x,y,1,1,O)}
   // puerta en arco y ventanuco
   ov(cx,56,5,4,O);r(13,56,11,11,O);ov(cx,56,4,3,'#a86848');r(14,56,9,10,'#a86848');r(15,55,2,11,'#c08860');r(18,54,1,12,O);r(20,61,1,2,'#f8e070');r(12,66,13,2,'#c8c0c8');
   ov(cx,39,4,4,O);ov(cx,39,3,3,'#d8d0d8');ov(cx,39,2,2,'#3a4466');r(17,38,1,1,'#b8e6f6');
   // balcon redondo con barandilla
   ov(cx,23,14,5,O);ov(cx,23,13,4,'#8c86a0');ov(cx,21,14,4,O);ov(cx,21,13,3,'#d8d0d8');
   // linterna de cristal (apagada: alguien se llevo la luz)
   bloque(10,9,16,13,'#3a4466');r(12,10,3,10,'#5a6488');r(12,10,1,10,'#8c9cc0');for(const x of[17,22])r(x,9,1,13,O);
   for(let x=6;x<=30;x+=4){const h=Math.round(2*Math.sqrt(1-((x-18)/13)**2));r(x,16+h,1,6,O)}for(let x=5;x<=31;x++)r(x,16+Math.round(2*Math.sqrt(Math.max(0,1-((x-18)/13)**2))),1,1,O);
   // cupula roja y veleta
   for(let y=1;y<=9;y++){const w=Math.round(12*Math.sqrt(1-((9-y)/8.5)**2));r(cx-w,y+1,w*2,1,O);if(w>1){r(cx-w+1,y+1,w*2-2,1,'#d86050');r(cx+w*.3|0,y+1,Math.max(0,w*.7-1|0),1,'#a84048');if(y>2&&y<8)r(cx-w+2,y+1,2,1,'#f88878')}}
   ov(cx,11,13,2,O);r(7,10,22,1,'#a84048');r(17,0,2,3,O);r(18,0,1,1,'#f8e070')}),11*32-20,5*32);
 tapa('x',10,4,12,4);
 // fuente: pilón de piedra, dos platos y agua que cae; 28 cuadros
 const cuadros=Array.from({length:28},(_,f)=>doble(50,40,()=>{
   ov(25,29,25,9,'#58a888');ov(25,26,24,9,O);ov(25,26,23,8,'#8c86a0');ov(25,23,23,8,O);ov(25,23,22,7,'#d8d0d8');ov(25,23,19,5,'#3870b0');ov(25,24,18,4,'#5090d8');
   for(let x=6;x<46;x+=7)r(x,29+Math.round(3*Math.sin((x-3)/44*Math.PI)),1,3,'#706a88');
   for(let k=0;k<3;k++){const a=((f>>1)+k*5)%14;r(9+k*13+(a/5|0),23+(k%2)*2,6-(a/5|0),1,'#a8d8f8')}
   bloque(22,13,6,13,'#c8c0c8');r(23,14,2,11,'#e8e0e8');ov(25,14,11,4,O);ov(25,14,10,3,'#d8d0d8');ov(25,13,8,2,'#5090d8');
   bloque(23,5,4,9,'#c8c0c8');ov(25,6,6,3,O);ov(25,6,5,2,'#d8d0d8');ov(25,5,3,1,'#5090d8');r(24,1-(f%4<2?0:1),2,4,'#e4f8ff');
   for(const s of[-1,1]){for(let i=0;i<4;i++){const d=(i*2+(f>>1))%7;r(s<0?20:29,8+d,1,2,'#b8e6f6');r(s<0?15:34,16+d,1,2,'#b8e6f6')}
    r((s<0?14:33)+(f%4<2?0:1),23,2,1,'#e4f8ff')}}));
 const fuente=hoja(cuadros[0].width,cuadros[0].height),agua=(_,ms)=>{const x=fuente.getContext('2d');x.clearRect(0,0,fuente.width,fuente.height);x.drawImage(cuadros[(ms/90|0)%28],0,0)};
 agua(0,0);pon(fuente,11*32+16-50,11*32);
 tapa('x',10,9,12,10);
 // pino en vista elevada: cada piso es un cono redondo visto desde arriba (borde inferior curvo)
 const PINO=sprite(40,48,()=>{const V=['#c0f890','#88e070','#58b858','#389048','#286838'];
   ov(20,44,17,3,'#48906888');r(15,37,10,8,O);r(16,37,8,7,'#805038');r(16,37,2,7,'#a87050');
   for(const[t,e,w,d]of[[21,35,19,5],[13,27,16,5],[6,19,12,4],[0,11,8,3]]){const col=[];
     for(let dx=-w;dx<w;dx++){const u=(dx+.5)/w,q=Math.sqrt(1-u*u);col.push([20+dx,Math.round(t+2+Math.abs(u)**1.3*(e-t-2)),Math.round(e+2+d*q)-((dx+w)%4==0?2:(dx+w)%4==2?0:1),u])}
     for(const[x,a,b]of col)r(x,b+1,1,2,'#18483870');
     for(const[x,a,b,u]of col){r(x,a-1,1,b-a+3,O);for(let y=a;y<=b;y++){const f=(y-a)/Math.max(1,b-a);let n=f<.3?1:f<.65?2:3;if(u>.35)n++;if(u<-.3&&n>0)n--;if(y>b-2)n=4;r(x,y,1,1,V[Math.min(4,n)])}}
     col.forEach(([x,a,b],i)=>{if(i<2||i>col.length-3)return;r(x,Math.round(a+(b-a)*.55)+[0,1,2,1][i%4],1,1,V[i>col.length*.65?3:1])})}
   r(19,0,2,3,O);r(19,2,2,1,V[0])});
 // pon() apoya el arbol por su base: a la izquierda no hay ninguno que pise la entrada (fila 9, como la salida de la Ruta 1)
const calle=b=>b>256&&b<394;   // a la izquierda ninguno pisa la entrada (filas 8 y 9)
 for(let y=62;y<=H*32+20;y+=32){if(!calle(y)){pon(PINO,-12,y);pon(PINO,W*32-28,y)}}
 for(const x of[-12,W*32-28]){pon(PINO,x,256);pon(PINO,x,382)} // el segundo tapa las filas 10 y 11, que bloquean
 for(let x=20;x<W*32-40;x+=33){pon(PINO,x,40);pon(PINO,x,H*32+16)}
 for(const[x,y]of[[8,7],[13,7],[7,12],[13,12],[19,10]]){pon(FAROLA,x*32+2,(y+1)*32-8);G[y][x]='x'}
 const suelo=doble(W*16,H*16,()=>{r(0,0,W*16,H*16,'#80d0a8');
  for(let y=0;y<H*16;y+=8)for(let x=y%16?8:0;x<W*16;x+=16){const c=(x+y)%48<16?'#a8e8c0':'#60b890';r(x+2,y+2,1,2,c);r(x+4,y+3,1,2,c);r(x+6,y+2,1,2,c)}
  const C=[[0,8,4,2],[3,8,19,2],[5,7,1,1],[16,7,1,1],[10,5,3,3],[9,9,5,3],[4,16,14,1],[8,12,2,4]].map(c=>c.map(n=>n*16));
  for(const[x,y,w,h]of C){r(x-3,y-3,w+6,h+6,'#b8e8b0');for(let i=-2;i<w+2;i+=4){const d=i>>2&1;r(x+i,y-2+d,4,3,'#d8d890');r(x+i,y+h-1-d,4,3,'#d8d890')}for(let k=-2;k<h+2;k+=4){const d=k>>2&1;r(x-2+d,y+k,3,4,'#d8d890');r(x+w-1-d,y+k,3,4,'#d8d890')}}
  for(const[x,y,w,h]of C)r(x,y,w,h,'#f0e898');
  for(const[x,y,w,h]of C)for(let j=y+4;j<y+h-3;j+=8)for(let i=x+(j%16==y%16?4:10);i<x+w-4;i+=12){r(i,j,1,1,'#d8d078');r(i+3,j+3,1,1,'#f8f4c0')}});
 G[8][0]=G[9][0]='S';G[8][W-1]=G[9][W-1]='N';
 // ---------- Puerto: al este de Faroluz (misma receta a 16 px x2) ----------
 const puerto=(()=>{const G=Array.from({length:18},()=>Array(22).fill('x')),cosas=[],pon=(c,x,b)=>cosas.push([c,x,b]);
  const abre=(c,x0,y0,x1,y1)=>{for(let y=y0;y<=y1;y++)for(let x=x0;x<=x1;x++)G[y][x]=c};
  abre('.',1,2,10,12);abre('.',11,8,18,9);abre('.',17,4,18,13);abre('S',0,8,0,9);
  abre('x',5,2,9,4);abre('x',10,5,10,6);abre('x',9,6,9,6);abre('x',6,10,7,10);
  const suelo=doble(352,288,()=>{r(0,0,352,288,'#80d0a8');for(let y=0;y<288;y+=8)for(let x=y%16?8:0;x<352;x+=16)r(x+2,y+2,1,2,(x+y)%48<16?'#a8e8c0':'#60b890');
   const arena=(x,y,w,h)=>{r(x,y,w,h,'#f0e898');for(let j=y+4;j<y+h-3;j+=8)for(let i=x+4+(j%16?6:0);i<x+w-4;i+=12)r(i,j,1,1,'#d8d078')};
   arena(0,128,176,32);arena(96,64,80,112);
   r(176,0,176,288,'#4a9ad0');r(0,208,176,80,'#4a9ad0');
   for(let i=0;i<150;i++){const x=(i*137)%345,y=(i*61)%285;if(x>194||y>226)r(x,y,4+i%6,1,i%4?'#78bce4':'#c0e4f4')}
   // muro con altura: albardilla clara arriba, cara en sombra hacia el mar y sombra en el suelo
   const piedra=(x,y,w,h)=>{bloque(x,y,w,h,'#d8d2d8');r(x+1,y+1,w-2,1,'#f4f0f4');for(let j=y+12;j<y+h-3;j+=12){r(x+1,j,w-2,1,'#8c86a0');r(x+1,j+1,w-2,1,'#f4f0f4')}};
   const cara=(x,y,w,h)=>{bloque(x,y,w,h,'#8c86a0');for(let j=y+5;j<y+h-1;j+=5)r(x+1,j,w-2,1,'#5c566c');for(let j=y+1,k=0;j<y+h-2;j+=5,k++)for(let i=x+3+(k%2)*6;i<x+w-2;i+=12)r(i,j,1,4,'#5c566c')};
   // tramos verticales (separados en el hueco del muelle)
   for(const[y,h]of[[0,120],[160,48]]){r(172,y,4,h+6,SOMBRA);
    bloque(186,y,9,h+8,'#706a88');for(let j=y+8;j<y+h+4;j+=8)r(187,j,7,1,'#4a445c');
    r(195,y+4,5,h+6,'#2f6a94');r(200,y+10,1,h-6,'#c0e4f4');piedra(176,y,12,h)}
   cara(176,119,19,10); // canto del tramo de arriba, junto al paso
   // tramo horizontal: albardilla y frente hasta el agua
   r(0,204,176,4,SOMBRA);cara(0,217,195,14);r(0,231,197,4,'#2f6a94');for(let i=4;i<192;i+=14)r(i,235,7,1,'#c0e4f4');piedra(0,207,188,11);
   for(let i=12;i<186;i+=12)r(i,208,1,9,'#8c86a0');
   const tono=['#c9925c','#bd8450','#d29d68'],agua_=(x,y,w,h)=>r(x,y,w,h,'#2f6a94');
   // sombra en el agua y pilotes
   agua_(192,166,80,7);agua_(304,70,6,160);agua_(276,224,32,7);
   for(let x=200;x<268;x+=22){bloque(x,156,7,18,'#64402c');r(x-2,173,11,2,'#c0e4f4')}
   for(const x of[275,294]){bloque(x,218,7,18,'#64402c');r(x-2,235,11,2,'#c0e4f4')}
   // tramo horizontal: tablones cruzados y su canto
   r(176,127,97,34,O);for(let x=176,i=0;x<272;x+=8,i++){r(x,128,7,32,tono[i%3]);r(x,128,1,32,'#e8bc88');r(x+2,131,2,1,'#6a4630');r(x+2,156,2,1,'#6a4630')}
   r(192,160,80,5,'#8a5c3a');r(192,165,80,1,O);
   // tramo vertical
   r(271,63,34,162,O);for(let y=64,i=0;y<224;y+=8,i++){r(272,y,32,7,tono[(i+1)%3]);r(272,y,32,1,'#e8bc88');r(275,y+3,1,2,'#6a4630');r(300,y+3,1,2,'#6a4630')}
   r(271,128,2,32,tono[0]);r(272,224,32,5,'#8a5c3a');r(272,229,32,1,O);
   // norays y cuerda entre ellos
   const noray=(x,y)=>{bloque(x,y,7,13,'#8a5c3a');r(x+1,y+1,5,2,'#e0b080');r(x+1,y+5,5,2,'#e0c488')};
   const cuerda_=(x,y,w,h)=>{if(w>h){for(let i=0;i<w;i++)r(x+i,y+Math.round(3*Math.sin(Math.PI*i/w)),1,2,'#d8bc80')}else r(x,y,2,h,'#d8bc80')};
   for(let x=214;x<262;x+=24)cuerda_(x,122,24,2);for(const x of[211,235,259])noray(x,119);
   cuerda_(303,72,2,136);for(const y of[62,104,160,208])noray(301,y);noray(268,62);noray(268,208);
   bloque(328,240,10,12,'#e85060');r(330,244,6,2,'#f8f0e0')});
  // objetos del puerto: la receta del faro y la fuente (contorno, luz por la izquierda, pixel doble)
  const sombra=(x,y,rx,ry)=>ov(x,y,rx,ry,SOMBRA);
  // casa del barquero: tejado de tejas, chimenea, salvavidas y ventanas
  pon(doble(80,62,()=>{sombra(40,57,39,5);bloque(62,4,9,16,'#a8a0a8');r(61,4,11,3,O);r(64,8,2,10,'#c8c0c8');
   bloque(8,30,64,28,'#f0e4c8');r(9,31,3,26,'#fbf6ee');r(66,31,5,26,'#d8c8a8');for(let y=36;y<54;y+=5)r(9,y,62,1,'#d8c8a8');
   r(9,52,62,5,'#8c86a0');for(let x=14;x<70;x+=9)r(x,52,1,5,'#706a88');
   tejado(80,34,['#203860','#98d0f0','#5090d0','#3870b0']);
   bloque(34,40,13,18,'#a86848');r(36,42,4,14,'#c08860');r(42,42,3,14,'#885030');r(43,49,2,2,'#f8e070');
   for(const x of[15,55]){bloque(x,39,10,10,'#fbf6ee');r(x+2,41,6,6,'#7cc4e4');r(x+2,41,6,2,'#b8e6f6');r(x+4,41,1,6,'#fbf6ee');r(x-1,49,12,2,'#885030')}
   ov(40,30,6,6,O);ov(40,30,5,5,'#fbf6ee');r(38,25,5,3,'#e85060');r(38,33,5,3,'#e85060');r(35,28,3,5,'#e85060');r(43,28,3,5,'#e85060');ov(40,30,2,2,'#203860')}),160,166);
  // barril: panza redonda, duelas, dos aros de hierro y tapa
  const barril=doble(16,20,()=>{sombra(8,17,8,3);for(const[y,x,w]of[[3,3,10],[4,2,12],[6,1,14],[14,2,12],[16,3,10]])r(x,y,w,y==6?8:2,O);
   r(4,4,8,13,'#a86848');r(2,6,12,8,'#a86848');r(3,4,10,2,'#a86848');r(3,14,10,2,'#a86848');r(3,6,2,8,'#d09868');r(11,5,2,11,'#80502c');for(const x of[6,9])r(x,5,1,11,'#885838');
   for(const y of[6,13]){r(2,y,12,2,'#56506a');r(3,y,4,1,'#b8b0c8')}ov(8,3,5,2,O);ov(8,3,4,1,'#c08860');r(5,2,4,1,'#e0b080')});
  // caja: tapa clara, frente alto y oscuro, sombra en el suelo (se ve que abulta)
  const cajon=(y,h)=>{bloque(1,y,14,6,'#e8bc88');r(3,y+2,10,1,'#f8d8a8');bloque(1,y+5,14,h,'#9c6438');r(3,y+7,10,h-4,'#b07848');r(12,y+6,2,h-2,'#7a4a28');
   for(const x of[6,9])r(x,y+7,1,h-4,'#7a4a28');r(2,y+5+(h>>1)-1,12,3,'#6e4428');r(2,y+5+(h>>1)-1,12,1,'#c08860')};
  const caja=doble(16,24,()=>{sombra(10,21,9,3);cajon(3,15)});
  const pila=doble(16,38,()=>{sombra(10,35,9,3);cajon(17,15);cajon(2,13)});
  // caja de pescado con hielo
  const pescado=doble(20,19,()=>{sombra(11,16,11,3);bloque(0,3,20,8,'#e4eff0');for(const[x,y,c]of[[3,4,'#7ca0c0'],[10,3,'#e08868'],[6,6,'#98b8d0']]){ov(x+3,y+1,4,2,O);ov(x+3,y+1,3,1,c);r(x+6,y,2,3,c);r(x+1,y,1,1,O)}
   bloque(0,9,20,9,'#8a6a4a');r(2,12,16,1,'#6a4a34');r(2,15,16,1,'#6a4a34')});
  // rollo de cuerda
  const cuerda=doble(16,13,()=>{sombra(8,10,9,3);ov(8,7,8,5,O);ov(8,7,7,4,'#c8a868');ov(8,6,5,3,'#8a6c40');ov(8,6,4,2,'#e0c488');ov(8,6,2,1,'#6a4c30');r(13,9,3,2,'#c8a868')});
  // red tendida entre dos postes
  const red=doble(34,28,()=>{sombra(17,25,17,3);for(let x=5;x<30;x+=4)r(x,7,1,15,'#5a7a78');for(let y=9;y<23;y+=4)r(4,y,26,1,'#5a7a78');
   for(const x of[1,29]){bloque(x,2,4,25,'#8a5c3a');r(x+1,3,1,22,'#c08860')}r(4,5,26,2,'#c8a868');for(const x of[9,17,24]){ov(x,8,2,2,O);ov(x,8,1,1,'#e85060')}});
  // ancla apoyada
  const ancla=doble(18,22,()=>{sombra(9,19,9,3);ov(9,4,4,4,O);ov(9,4,3,3,'#8c86a0');ov(9,4,1,1,O);bloque(7,6,5,14,'#706a88');bloque(3,8,13,4,'#706a88');bloque(1,14,4,6,'#706a88');bloque(14,14,4,6,'#706a88');bloque(2,17,14,4,'#706a88');r(8,8,1,10,'#b8b0c8')});
  // barca: casco redondeado, bancos y remos
  const barca=doble(42,64,()=>{ov(21,56,21,6,'#3878a8');for(const[y,rx]of[[3,6],[6,10],[9,13],[13,15],[18,17]]){r(21-rx-1,y,rx*2+2,6,O)}r(3,20,36,34,O);r(5,52,32,6,O);
   for(const[y,rx]of[[4,5],[7,9],[10,12],[14,14],[19,16]])r(21-rx,y,rx*2,6,'#e8e0d0');r(4,22,34,31,'#e8e0d0');r(6,53,30,4,'#e8e0d0');r(4,40,34,13,'#c25a58');r(6,53,30,4,'#c25a58');
   r(8,14,26,39,O);r(10,10,22,5,O);r(9,15,24,37,'#b87c48');r(11,11,20,4,'#b87c48');for(const x of[15,21,27])r(x,15,1,37,'#98603c');
   for(const y of[21,35,46]){bloque(7,y,28,5,'#dca870')}
   for(const x of[1,37]){r(x,22,4,26,O);r(x+1,23,2,24,'#c9925c');bloque(x-1,44,6,11,'#dca870')}});
  pon(pila,320,224);pon(caja,288,224);pon(barril,192,350);pon(barril,224,350);pon(barril,208,354);
  pon(red,62,192);pon(cuerda,288,382);pon(pescado,314,160);pon(ancla,62,350);pon(barca,604,344);
  abre('x',2,5,3,5);abre('x',10,4,10,4);abre('x',9,11,9,11);abre('x',2,10,2,10);
  // pinos y farolas: coordenadas en pixeles finales, apoyados en b
  for(let x=-8;x<320;x+=40)pon(PINO,x,64);
  for(const b of[126,190,252,382,416]){pon(PINO,-14,b)}
  for(const[x,y]of[[3,7],[6,7],[10,11]]){pon(FAROLA,x*32+2,(y+1)*32-8);G[y][x]='x'}
  // el mismo oleaje que el río; las cajas son muro, muelle y boya
  const seco=[[0,200,202,237],[170,0,202,167],[174,124,312,182],[266,58,312,246],[324,236,342,256]];
  const agua=(c,ms)=>{for(let i=0;i<110;i++){const x=(i*137+ms/(i%3?70:45))%360-8|0,y=(i*61)%284+(Math.sin(ms/400+i)>.6?1:0),w=5+i*7%9;
   if((x<176&&y<210)||seco.some(([a,b,d,e])=>x+w>a&&x<d&&y>=b&&y<e))continue;c.fillStyle=i%4?'#b8ecf6':'#6cbcdc';c.fillRect(x*4,y*4,w*4,4)}};
 return{agua,puertas:[[7,4,'barquero']],suelo,cosas,mapa:G.map(f=>f.join(''))}})();
 return{puerto,puertas:puertasBr,pino:PINO,agua,suelo,cosas,mapa:G.map(f=>f.join(''))}})();

// ---------- Leo y Quique: hojas del usuario (arte/*_hoja.png) a su rejilla real; 3 filas (frente, espalda, derecha) x 3 (quieto, paso, paso) ----------
const HOJAS={"leo":{"p":["#1d1622","#453833","#65514a","#d08067","#ffc9ac","#612130","#e59570","#fbb48e","#050407","#3b1721","#7f2c3f","#3d562b","#477275","#3f6ea9","#587937","#f4be2f","#d78745","#345460","#274679","#30598f","#ca1cb7","#b56c6e","#90225c","#8c552a","#654122","#a51674","#480047","#502d14","#922d81","#28335b","#27263d","#bf1f94","#9e5f59","#640068","#c06a4a","#78772a","#fbc34d","#ad6429"],"c":[["..........aaaaaa..a.....","........aaabbbbaaaba....","......aabbbbbbbbbabba...","....aabbbbbbbbababba....","....ababcbbbbbbbbbbaa...",".....abbbcbbbbbbbbcba...","....aabbbbccbbcbccbbaa..","....abbbbbbbbbbbbbbaaa..","...abbabbbbabbbabbaaaa..","...aaaabbbaabbadabbaaa..","....aaabbadabadedabaaa..","....fgaaagdaageeedaagf..","....fdaadfffgegffhaagf..","....aeadeeieeeeieedaej..",".....abgeeieeeeieegaa...","......fggeeeeeeeeggk....",".......dgeeeeegeegg.....","......bbfdeegdeedfbb....",".....blmnffeeeeffnnlb...",".....bomnobpqqpbonnob...","....boorsooppppoortoocu.","...kebbrbooppppoolslbevw","...keeaooooppppooobaeevw","...weeabbbbxxxxbbbyaeevz","....kkabxxxxffxxxxxakku.","......Abxxfaaaayxxxa....","......Abjja....ajBya....","......Abyja....ayyya....",".......Aaa......aaa....."],["..........aaaaaa..a.....","........aabbbbbaaaba....","......aabbbbbbbbbabba...","....aabbbbbbbbababba....","....ababcbbbbbbbbbbaa...",".....abbbcbbbbbbbbcba...","....aabbbbccbbcbccbbba..","....abbbbbbbbbbbbbbaaa..","...abbabbbbabbbabbaaaa..","...aaaabbbaabbadabbaaa..","....aaabbadabadedabaaa..","....fgaaaggaadeeegaagf..","....fgbadffkgegffeaagf..","....jeadeeieeeeieedaea..",".....aageeieeeeieegaj...","......fdgeeeeeeeeggb....",".......dgeeeeegeegdw....","......bbfdeeggeedfbbb...",".....boonkkeeeeffnmoob..",".....kkknolpqqplosmobgk.","....keedkooppppoossaggk.","....keeekooppppoooa.kk..","....keeekooppppooba.....",".....kkkkbbxxxxbbxa.....",".......axxxxyyxxxxa.....",".......ayxxfaafxxxa.....","........aBfa..ayjBa.....",".........aa...ayyya.....","...............aaa......"],["..........aaaaaa..a.....","........aaabbbbaaaba....","......aabbbbbbbbbabba...","....aabbbbbbbbababba....","....ababcbbbbbbbbbbaa...",".....abbbcbbbbbbbbcba...","....aabbbbccbbcbccbbaa..","....abbbbbbbbbbbbbbaaa..","...abbabbbbabbbabbaaaa..","...abaabbbaabbadabbaaa..","....aaabbadabadegabaaa..","....fgaaaggaageeedaagf..","....bgaadfffgegffhaagf..","....aeadeeieeeeieedaej..",".....aageeieeeeieegba...","......fggeeeeeeeeggf....","......wggeeeeegeegk.....",".....blkfgeeggeedfbC....","....boonrkkeeeekknoob...","...kgbosbolpdqpbonkkk...","...kggaslooppppookdeek..","....kk.aoooppppookeeek..",".......abooppppookeeek..",".......axbbxxxxbbfkkk...",".......axxxyffxxxxa.....",".......axxxfaafxxja.....",".......abbba..aBja......",".......ayyja...aa.......","........aaa............."],["......a..aaaaaa.........",".....abaaabbbbaaa.......","....abbabbbbbbbbbaa.....",".....abbababbbbbbbbaa...","....aabbbbbbbbbbcbaba...","....abcbbbbbbbbccbba....","...abbbccbbbbccbbbbaa...","...abbbbbbbbbbbbbbbba...","...abbbbbbbbbbbbbbbbba..","...aabbbbbbbbbbbbbbaba..","...aaabbbbbbbbbbbbaaa...","...fdaabbbbbbbbbbaagf...","...fgaaaabbbbbbaaaagf...","....faaaaaaaaaaaaaaf....",".....aaaaaaaaaaaaaa.....","......aaaaaaaaaaaa......","......baaaaaaaaaab......",".....bbnarrrrrranlb.....","....blosDnnnnnnDsolb....","....booDrnnnnnnrEoob....","...boolDnDnnnnrnEloocu..","..kebllDnsrDDrsnallbevw.","..keebbDnsnnnnsnabaeevw.","..FvvabDrssssssrayavGCu.","...kkabxDDEEEEEDyxakku..",".....Acxxbaaaafxxxa.....",".....Abjja....abjya.....",".....Abyja....aByya.....","......Haa......aaa......"],["......a..aaaaaa.........",".....abaaabbbbaaa.......","....abbabbbbbbbbbaa.....",".....abbababbbbbbbbaa...","....aabbbbbbbbbbcbaba...","....abcbbbbbbbbccbba....","...abbbccbbbbccbbbbaa...","...abbbbbbbbbbbbbbbba...","...abbbbbbbbbbbbbbbbba..","...aabbbbbbbbbbbbbbaba..","...aaabbbbbbbbbbbbaaa...","...fgaabbbbbbbbbbaagf...","...fgaaaabbbbbbaaaagf...","....faaaaaaaaaaaaaaf....",".....aaaaaaaaaaaaaa.....","......aaaaaaaaaaaa......",".....bbaaDDDDDDaabb.....","....blooEnnnnnnDoolb....","...kbooarnnnnnnsaooob...","...kdooEnsnnnnDnaoobgk..","...kggaantDDDDsnaalggk..","....kkaansnnnnsnaakkk...","......aarsstsssDaa......","......axDDEEDDDbxa......","......axxxyyfxxxxa......","......ayyfaaaaByba......","......abjja...aaa.......","......ajjja.............",".......aaa.............."],["......a..aaaaaa.........",".....abaaabbbbaaa.......","....abbabbbbbbbbbaa.....",".....abbababbbbbbbbaa...","....aabbbbbbbbbbcbaba...","....abcbbbbbbbbccbba....","...abbbccbbbbccbbbbaa...","...abbbbbbbbbbbbbbbba...","...abbbbbbbbbbbbbbbbba..","...aabbbbbbbbbbbbbbaba..","...aaabbbbbbbbbbbbaaa...","...bdaabbbbbbbbbbaagf...","...fgaaaabbbbbbaaaagf...","....faaaaaaaaaaaaaaf....",".....aaaaaaaaaaaaaa.....","......aaaaaaaaaaaa......",".....bbaaDDDDDDaabb.....","....blolannnnnnDoolb....","...boooEsnnnnnnraoolb...","..khbooEnsnnnnDnaoogk...","..khhlaEnssDDrsnaaggk...","..wkkfaDnsnnnnsnaakk....","......aErsstssssaa......","......axEDEDDDEbxa......","......axxxxfxxxxxa......","......afybaaaayyfa......",".......aaa...ajjba......",".............ajjja......","..............aaa......."],["........................","......a..aaaaaa.........",".....abaaabbbbaaa.......","....abbaabbbbbbbbaaa....",".....abbbbbbbbbbbbbba...","....aabcbbbbbbbbcbaa....","....abbccbbbbbbcbbba....","...abbbbbbccbcbbbbbaa...","...abbbbbbbbbbbbabbba...","...aabbbbbbbbbbbaaaba...","...aaabbbbbbbbbadeaaa...","...aaaabbbabbaadeeIaa...","...aaaaaaaaabadfffea....","....aaaaaaaaaGggieek....","....aaaaaeeaageeieek....",".....aaaaeedaeeeeeek....","......aaaagggeeeeek.....","......aaaakkggeedk......",".....annnsnnnbqkk.......","....annnaaoobnopk.......","....arrralooDnopa.......","....annnaooobnopa.......","....annnkeeekoopa.......","....assskeeekoopa.......",".....aaaagggfbba........","........akkkxxa.........",".........axxxfa.........",".........ajbyyfa........","..........aaaaa........."],["........................","......a..aaaaaa.........",".....abaaabbbbaaa.......","....abbaabbbbbbbbaaa....",".....abbbbbbbbbbbbbba...","....aabcbbbbbbbbcbaa....","....abbccbbbbbbcbbba....","...abbbbbbccbcbbbbbba...","...abbbbbbbbbbbbabbba...","...aabbbbbbbbbbbaaaba...","...aaabbbbbbbbbadeaaa...","...aaaabbbabbbadeeGaa...","...aaaaaaaaabagfffea....","....aaaaaaaaaGggieek....","....aaaaaeeaageeieek....",".....aaaaeedaeeeeeek....","......aaaagggeeeeek.....",".....aaaackkggeegk......","....annnnrsnbJGkk.......","...annrralobnlpk........","...arrstaloobkkk........","...anntnsboooeeek.......","...asttrnnbbfeeek.......","....aaaaloobkeeek.......",".....afxbbbbbkkkyaaa....","....abxxxxxxxyyyyfxa....","....afbxxxaaaayybfaa....","....abbyaa....ayfa......",".....aaa.......aa......."],["........................","......a..aaaaaa.........",".....abaaabbbbaaa.......","....abbaabbbbbbbbaaa....",".....abbbbbbbbbbbbbba...","....aabcbbbbbbbbcbaa....","....abbccbbbbbbcbbba....","...abbbbbbccbcbbbbbaa...","...abbbbbbbbbbbbabbba...","...aabbbbbbbbbbbaaaba...","...aaabbbbbbbbbadeaaa...","...aaaabbbabbaadeedaa...","...aaaaaaaaabagfffea....","....aaaaaaaaavggieek....","....aaaaaeeaadeeieek....",".....aaaaeedaeeeeeek....","......aaaaggdeeeeek.....",".....aaaaakkggeedk......","....annnnsnntbqff.......","...annDsalooltkkk.......","...arrnnalooobgeek......","...annnnaoboooeeek......","...annnrnnnbbleegk......","....aaaaoooooKkkk.......",".....afxbbbbbLayaaa.....","....aBxxxxxxyjyyyyxa....","....aBxxxxaaaayybya.....","....axbaaa....ayBa......",".....aa........aa......."]]},"quique":{"p":["#281318","#207888","#2c8c9b","#215b70","#cb9346","#e5b863","#9d6033","#f9a184","#ffd5b6","#ffbca1","#843a31","#030100","#661720","#e1886f","#902321","#af2629","#bd794c","#6a7075","#979da4","#bb0c99","#912748","#bb6e78","#a0126b","#d26897","#233141","#500047","#494e65","#4c5c86","#eb9a3f","#7a8288","#253a5e","#461319","#8a763f","#a04b5c","#4d2e32","#faeacb"],"c":[["........aaaaaa........","......aabccccbaa......",".....abbcccccccba.....","....abccccccccccba....","....abcddddddddcba....","...abddcbbbbbbcddba...","...adbbcbcbbcbcbbda...","..abbbbcddddddcbcbba..","..abbdddeeffegdddbba..","..abdefegffegfgeedba..","..adeffggffghihgfeda..",".geefeggggghigggefeeg.","..geeghjhhiiiiihgeek..","..gighiiliiiiliihgik..","...khhiiliiiiliihhk...","..geghhiiiiiiiihhgeg..","...ggkhiihiihiihkgg...","....mmkniihhiihkmm....","...moogmmiiiimmgpkm...","...mpoqomrhhrmkeopkm..","..mpomgpksrrskpgmkpkt.",".uimmgmomssssmomgmmivw",".uiimmkpkssssopkpmiivw",".wiiammkmsssrmkmmaiixt","..kuayyyyyyyyyyyyakkt.","....zABByaaaayBBBa....","....zeiCa....aeiea....","....ziiia....aiiia....",".....zaa......aaa....."],["........aaaaaa........","......aabccccbaa......",".....abbcccccccba.....","....abccbcccccccba....","....abcddddddddcba....","...abddcbcbbcbbddba...","...adcbcbcccbbcbcda...","..abbbbcddddddcbbbba..","..abbdddeeffegdddbba..","..abdefegffeghgeqdba..","..adefeggffghihgfeda..",".geefeggggghigggefeeg.","..keeghhhhiiiiihgqek..","..kighiiliiiiliihgik..","...khhiiliiiiliihhk...","..geghhiiiiiiiihhgeg..","...ggkhiihiihiihggg...","....mmkhiihhiihkmom...","...mpogmmiiiimmgopom..","...mmmeomrhhrmoemomhk.","..kiiekpksrrskpgmmhhk.","..kiiimomssssmoma.uu..","..uiiimpkssssopoa.....","...okkmomsssDmkma.....",".....ayyyyyyyyyya.....",".....ayEyaaayrBra.....","......aeea..aeiea.....",".......aa...aiiia.....",".............aaa......"],["........aaaaaa........","......aabcbccbaa......",".....abbcccccbbba.....","....abbbccccccbcba....","....abcddddddddcba....","...abddcbbbbcbcddba...","...adbbcbbbbcbbbcda...","..abbbbcddddddbbcbba..","..abbdddeeffegdddbba..","..abdefegffeghgeedba..","..adeffggffghihgfeda..",".geefeggggghigggefeeg.","..geeghhhhiiiiihgefg..","..kighiiliiiiliihgik..","...khhiiliiiiliihhk...","..geghhiiiiiiiihhgeg..","...ggkhiihiihiihkgg...","...mmmkhiihhiihkmm....","..mopogmmiiiimmgkpm...",".khmkmekmrhhrmoemmm...",".khhFmgpksrrskpkeiik..","..kk.amomssssmomiiik..",".....akpksssskpkiiik..",".....amkmsssrmomkkk...",".....ayyyyyyyyyya.....",".....aBBByaayEyya.....",".....aeiea..aeea......",".....aiiia...aa.......","......aaa............."],["........aaaaaa........","......aabbcccbaa......",".....abbbbbbbbbba.....","....abcbcbbbbcccba....","....abbcbbbbbccbba....","...abbbbbcbbbbbbbba...","...abbbbbbbbbbbbbba...","..acdbbbbbbbbbbbbdca..","..abcdbbbbbbbbbbdcba..","..abbcddbbbbbbddcbba..","..gdbbbbddddddbbbbdg..",".geedbbbccccccbbbdeeg.","..geeddbbbbbbbbddeeg..","...kfeeddddddddeefk...","..geeeeeeeeeeeeefeeg..","...gggfegeeeegefggg...",".....mkgkkkkkkggm.....","....mogkeeeeqqkgom....","...mookgeGeeeegkoom...","...mpmkqggeeeggkmpmm..","..mpkokqeggggeqkoopmt.",".uimmmkggeeeeggkmmmiHw",".uiimkkggeeegegkomjiHw",".tHHmmmkggggggkmmmHHwt","..kkaayykkkkkkyyyakkt.","....zyEyyaaaayyEya....","....zrrBa....arrra....","....zqeea....aeeea....",".....zaa......aaa....."],["........aaaaaa........","......aabcbcbcaa......",".....abcbbbcccbba.....","....abcbccbbccccba....","....abbccbbbbccbba....","...abbbbcbbbbcbbbba...","...abbbbbbbbbbbbbba...","..acdbbbbbbbbbbbbdca..","..abbdbbbbbbbbbbdcba..","..abbcddbbbbbbddcbba..","..gdbbbcddddddcbbbdg..",".gfedbbbccbbccbbbdefg.","..keeddbbbbbbbbddeeg..","...gfeeddddddddeefg...","..geefeeeeeeeeeefeeg..","...gggfekkkkkkefggg...","....mkgkeeeeqqkgom....","...mpokgegeeeegkopm...","..mpookggqeeegqkoopm..","..mkpmkgeggggegkmpohk.","..mmmokggeeeegqkomhhk.","...uumkggeeegeqkmkku..",".....amkggggggkma.....",".....ayykkkkkkyya.....",".....ayEyyyyyyyAa.....",".....arBraaaaeeea.....",".....aefea...aaa......",".....aeeea............","......aaa............."],["........aaaaaa........","......aabbbbbbaa......",".....abcbcbccbbba.....","....abcbbccbcbbbba....","....abbccbbbbccbba....","...abbbbcbbbbcbbbba...","...abbbbbbbbbbbbbba...","..acdbbbbbbbbbbbbdca..","..abcdbbbbbbbbbbdcba..","..abbcddbbbbbbddcbba..","..gdbbbcddddddccbbdg..",".geedbbbcccccbbbbdeeg.","..geeddbbbbbbbbddefk..","...kfeeddddddddeefk...","..geefeeeeeeeeeefeeg..","...gggfekkkkkkefggg...","....mkgkeeeeggkgom....","...mpkkgegeeeegkkpm...","..mpopkqgqeeegqkkkpm..",".khmpmkqeggggeqkmpkm..",".khhmkkggeeeegqkkmmm..",".kkkkmkqqeeegeqkmkk...",".....amkggqgggkma.....",".....ayykkkkkkyya.....",".....aAyyyyyyyyya.....",".....aeeeaaaarrra.....","......aaa...aeeea.....","............aeeea.....",".............aaa......"],["......................",".....aaaaaaaaa........","....abbbbbbbbbaa......","...abbbbbbbbbbbba.....","...abbbbbbbbcccbba....","...abbbbbbbccddddda...","..abbbbbbbdddcbbbccy..","..abbbbdddbbbbbcbcba..","..abbddbccbbbbdddddy..","..abdbcbccbdddfegeffg.","..adbbcbcddeffeihgefg.","..ybbbcddeeffeggihgg..","..ybbddeffffeghiiik...","..ybdgeeggeeghiliik...","...Eeeegiigqhiiliik...","..geefegiihhiiiiiik...","...ggeeeghhhiiiiik....","....ggegmkknhiihk.....","...gegggggggknkk......","..kggegkmooegmrk......","..kgeegmopoogmsa......","..kegggmmkmmgmsa......","..keeggkiiikkmsa......","..gggggkiiikpmra......","...kkkkmhhhkmma.......","........kkkyya........","........arrBya........","........aeeeiea.......",".........aaaaa........"],["......................",".....aaaaaaaaa........","....abbbbccccbaa......","...abccbbbbccccba.....","...abbbcbbbbcccbba....","...abbbccccbcddddda...","..abbbbbcbdddcbcbcby..","..abbbbdddcccbbcbbby..","..abbddbbbbccbdddddy..","..abdbcbbbbdddfegeffg.","..adbbcbcddeffeihgefg.","..ybbbbddeeffeggihgg..","..ybbddeffffeghiiik...","..Ebdqeeggeeghiliik...","...deeegiigghiiliik...","..geefegiihhiiiiiiu...","...ggeeeghhhiiiiik....","...kggekmkkhhiihu.....","..kgeqggggggkqkk......","..geeqgmopmgmrk.......",".kegkggmpopmkkk.......",".keeqkmompokiiik......",".keeekggqkmkiiik......","..gkkmpopopkiiik......","....aImmmmmykkkraaa...","...aeBByyyyyyyrBeJa...","...aeeBByaaaaBBeeaa...","...aeieaa....aeea.....","....aaa.......aa......"],["......................",".....aaaaaaaaa........","....abbbbbbccbaa......","...abccbbbbbbbcba.....","...abbbbbbbbbccbba....","...abbbbbbbccddddda...","..abbbbbbbdddbbbbccy..","..abbbbdddbcbbbcbcby..","..abbddbccbccbdddddy..","..abdbcbccbdddfegeffg.","..adbbcbcddeffejngefg.","..Ebbbcddeeffeggihgg..","..ybbddeffffeghiiik...","..Ebdqeeggeeghiliik...","...deeegiigqhiiliik...","..geefegiihhiiiiiik...","...ggeeeghhhiiiiik....","....kgegmkkhhiihk.....","...ggeggggggkqkk......","..kgeegmkopmgkku......","..kegkgkmpopmhiik.....","..keegomompomiiik.....","..kqqkggqgmmmiihk.....","...kkmoopopmskkk......","....ammmmmmmyyyaaa....","...aeBByyyyyyyrreia...","...aeerryaaaarreea....","...aeiaaa....aefa.....","....aa........aa......"]]},"entrenadora":{"p":["#2c1025","#c59b60","#d5b388","#5c3b26","#7a4e34","#a17144","#382c2c","#eb9b81","#ffd6bb","#73273c","#581b27","#d3806c","#050303","#95386c","#fbecd8","#b77179","#911b60","#cd7096","#a8157d","#9b7967","#903246","#c2159d","#4c0052","#2e6265","#297b8a","#63614d","#f9b492","#b58157","#354c49","#6b874a","#d625b3","#a45764","#6f0064","#557337","#995b30"],"c":[[".........aaaaaa.........",".......aabccccbaa.......","......abbcccccccba......",".....abbcccccccccba.....",".....abbdedededebba.....",".....addccccccccdda.....","...aacccbbbbbbbbcccaa...","..accbbbbbbbbbbbbbbcca..",".acbbbaaaaaaaaaaaabbbca.","acbbfaaagaagahhagaafbbca","abbfaaagaahahiiaagaafbba",".abjhaaahhhciiicaaahdba.","..ajhaahkdhiilddhaahja..","...aiaaiimiiiimiiaaia...","....agaiimiiiimiigaa....","....aaahiiiiiiiihgaa....","...agaaciiiiihiihaada...","...aaajdliihhiildjaaa...","..agajnfjjiiiijjenjaaa..",".agajnnfnjjhhjjnfnnjaga.",".aajnnjfnnjoijnnejnnjaa.","..jijjfjnnjoojnnjejjipq.","..jiikjnnjoooojnnjkiipq.","..niiajjjjoooojjjjaiirs.","...jjatccbbffbbccbaujv..",".....wxyyzaaaaeyyya.....",".....wacda....adcda.....",".....wddda....addda.....","......waa......aaa......"],[".........aaaaaa.........",".......aabccccbaa.......","......abbcccccccba......",".....abbcccccccccba.....",".....abbdddedddebba.....",".....addccccccccdda.....","...aacccbbbbbbbbcccaa...","..accbbbbbbbbbbbbbbcca..",".acbbbaaaaaaaaaaaabbbca.","acbbfaaaagagahcagaafbbca","abbfaaggaahahiiaagaafbba",".abdhaaahAchiiihaaahjba.","..adhaahddliildghaahja..","...aiagiimiiiimiiaaia...","....aggiimiiiimiiaga....","....aaghiiiiiiiihaaa....","...agaahiiiiiciihaaga...","...aaajjhiihhiihdjaaa...","..agajnejjiiiijjfnnnja..",".agajjjfnjjhhjjnfnnjhea.",".aajiibennjoijnnejkhhja.","...jiiijnnjoojnnja.jj...","...jiiijnjoooojnna......","....jjjjjjoooojjja......","......abbbbffbbcba......","......azyyzaaeyyya......",".......adda..adcda......","........aa...addda......","..............aaa......."],[".........aaaaaa.........",".......aabccccbaa.......","......abbcccccccba......",".....abbcccccccccba.....",".....abbdddddedebba.....",".....adeccccccccdda.....","...aacccbbbbbbbbcccaa...","..accbbbbbbbbbbbbbbcca..",".acbbbaaaaaaaaaaaabbbca.","acbbfaaaggagahhagaafbbca","abbfaaggaahaciiaagaaBbba",".abdhaaahAhhiiicaaahjba.","..ajhaahdjhiilddhaahja..","...aiagiimiiiimiiaaia...","....agdiimiiiimiigga....","....aadhiiiiiiiicgaa....","...agaahiiiiihiihaaga...","...aajjjhiihciihjjaaa...","..ajnnnfjjiiiijjenjaga..",".ajhjnnfnjjhhjjnfjjjaaa.",".ajhhajennjoijnnebiijaa.","...jj.adnnjoojnnjiiij...","......annjoooojnjiiij...","......ajjjoooojjjjjj....","......abcbbffbbbfa......","......ayyyfaaxyyCa......","......adcda..adda.......","......addda...aa........",".......aaa.............."],[".........aaaaaa.........",".......aaccccccaa.......","......abccccccccba......","....aabccccccccccbaa....","...abfbbccccccccbbfba...","..abbfbbbccccccbbbfbba..",".abbbdbbbbbbbbbbbbdbbba.",".abbbdfbbbbbbbbbbfdbcca.",".abcbfdfbbbbbbbbfdBccca.",".acbcbbdefbbbbfddbcccca.",".abcbcccbdddeddfcccccba.","..abccccccccccccccccba..","...abccccccccccccccba...","....aafbccccccccbfaa....",".....aaaaaaaaaaaaaa.....",".....adaaaaaaaaagda.....","....aaaaajnnnnDaaaaa....","....adagdddddDdDdada....","...jaaadebfbfDfedaaaj...","...agandfeeedeefdjaga...","...aajndfbfbfbffdnjaaE..","..qijnndffbfbfbfdnnjiFq.","..jiijndfbfbfbffdnjiiFq.","..sFtjjjdfbfbffdjjgFtnv.","...jjatbbddddddbbbajjv..",".....wtccfaaaafccba.....",".....wxyya....ayyya.....",".....wddda....addda.....","......Gaa......aaa......"],[".........aaaaaa.........",".......aaccccccaa.......","......abccccccccba......","....aabccccccccccbaa....","...abfbbccccccccbbfba...","..abbfbbbccccccbbbfbba..",".abbbdbbbbbbbbbbbbdbbba.",".abbbdfbbbbbbbbbbfdbcca.",".abcbbdfbbbbbbbbfdbccca.",".acbcbfdefbbbbfddbcccca.",".abcbcccbddddddbcccccba.","..abccccccccccccccccba..","...abccccccccccccccba...","....aafbccccccccbfaa....",".....aaaaaaaaaaaaaa.....",".....adaaaaaaaDaaga.....","....aaaadddddDdDaaaa....","....agadebfbfDfedaga....","...Gaaadfddedddfdaaaq...","...agandffbfbfbfdnagaj..","...aaandfbfbfbfbdnaaaj..","....jjndffbfbfbfdnjjj...","......ajdbfbfbfdja......","......abbddddddbba......","......accbbffbbbfa......","......ayyyaaaaddda......","......addda...aaa.......","......aggga.............",".......aaa.............."],[".........aaaaaa.........",".......aaccccccaa.......","......abccccccccba......","....aabccccccccccbaa....","...abfbbccccccccbbfba...","..abbfbbbccccccbbbfbba..",".abbbdbbbbbbbbbbbbdbbba.",".abbbdfbbbbbbbbbbfdbcca.",".abcbfdfbbbbbbbbfdbccca.",".acbcbBddfbbbbfddbcccca.",".abcbcccfdddeddbcccccba.","..abccccccccccccccccba..","...abccccccccccccccba...","....aafbccccccccbfaa....",".....aaaaaaaaaaaaaa.....",".....adaaaaaaaDaaga.....","....aaaadddddDdDaaaa....","....agadeBfbfDfedada....","...jaaadfeeeedefdaaaj...","..qagandffbfbfbfenaaa...","..jaaandfbfBfbfbdnaaa...","..njjjndffbfbfffdnjj....","......ajdffbfbfdja......","......abbddddddbba......","......afbbbffbbcca......","......adddaaaayyya......",".......aaa...addda......",".............aggga......","..............aaa......."],["........................",".........aaaaaa.........",".......aabcccccaa.......","......abbcccccccba......",".....abbcbcccccccba.....",".....abcbcccccccfddaaaa.","....abbbcbcccbdddbccccca","....abbbbcbdedfbcccccba.","....abbfeddfbccccccbaa..","....adddfbccccccbaaaa...","...afbbbccccbaaaacaga...",".aabbbcccbaaaaaahihaa...","abbbccbaaaaagaaddeia....",".aaaaaaaaaaagacimiij....","....aaggaiiaaciimiij....",".....aggaiiagiiiiiij....","..D...agaachaiiiiiu.....","...eDdaaaajjdhiicj......","..ebDfagaeffejljj.......","..deeagaajnnffjij.......","..efbgaajnnnjfjia.......","..ebfagajjnjjejoa.......","..efbaaajiiijnjoa.......","..ebfffjjiiijjioa.......","...ddddaachhjtfa........","........ajjjbba.........",".........ayyyga.........",".........adddcda........","..........aaaaa........."],["........................",".........aaaaaa.........",".......aabcccccaa.......","......abbcccccccba......",".....abbcbcccccccba.....",".....abcbccccccceddaaaa.","....abbbcbcccbdddbccccca","....abbbbcfdddfbcccccba.","....abbfdddfbccccccbaa..","....adddfbccccccbaaaa...","...afbbbccccbaaaacaaa...",".aabbbcccbaaaaaacilaa...","abbbccbaaaaagaaddjia....",".aaaaaaaaaaagacimiij....","....aagaaiiaaciimiij....",".....aaaaiiagiiioiij....","..D...aaaachaiiiiiu.....","...dDdaaaajjgciihj......","..dbHfagaeffejfjj.......","..dedadajnnjefje........","..dfbaaajnnnjeej........","..dbaaajnjnnjiiij.......","..dfaajffBejjiiij.......","...dddjjjjjjjiiij.......",".....ajffbbbbjjjxaaa....","....adyybbbffffyyfca....","....addyybaaaaxyddaa....","....adceaa....adda......",".....aaa.......aa......."],["........................",".........aaaaaa.........",".......aabcccccaa.......","......abbcccccccba......",".....abbcbcccccccca.....",".....abcbccccccceddaaaa.","....abbbcbcccbdedbccccca","....abbbbctdedfbcccccba.","....abbfdddfbccccccbaa..","....adddfbcccccctaaaa...","...afbbbccccbaaaahaaa...",".aabbbcccbaaaaaahihaa...","abbbccbaaaaagaaddeia....",".aaaaaaaaaaagahimiij....","....aaggaiiaaciimiij....",".....aggaiiadiiiiiij....","..D...agaachmiiiiij.....","...eDdaaaajjjciihj......","..eBzfagaeffejBjj.......","..eeeagajjnnjejjj.......","..dfbaaanjnnnjhiij......","..ebagajnnjnnjiiij......","..efaajfffIjjjiihj......","...dddjjjjjjjijjj.......",".....aefffbbbfbbaaa.....","....adyybbbbftfyydca....","....addyybaaaaxydda.....","....adcaaa....adda......",".....aa........aa......."]]}};
const LETRAS='abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
// cada punto de la hoja son 3 del mundo: esc=1 dice que ya va a su tamano
function muneco(quien,n,luz,salto){
 const{p,c:cuadros}=HOJAS[quien],f=cuadros[n],w=f[0].length,c=hoja(w*3,f.length*3+3),x=c.getContext('2d');c.esc=.7;
 const punto=(i,j,v)=>{x.fillStyle=v;x.fillRect(i*3,j*3+(salto?0:3),3,3)};
 f.forEach((l,j)=>[...l].forEach((k,i)=>{if(k!='.')punto(i,j,p[LETRAS.indexOf(k)])}));
 if(luz){const i=(w>>1)+[-8,7,4][n/3|0],j=f.length-9;punto(i,j,'#282838');punto(i,j+1,'#b8c0ca');punto(i,j+2,luz)}
 return c}
const juego=(quien,luz)=>{const t=(fila,salto)=>{const q=n=>muneco(quien,fila*3+n,luz,salto);return[q(1),q(0),q(2),q(0)]};
 return{frente:t(0),espalda:t(1),lado:t(2),corre_frente:t(0,1),corre_espalda:t(1,1),corre_lado:t(2,1)}};
Object.assign(chico,juego('leo'));
const andares={}; // vecinos que tienen cuadros propios al andar
{const q=juego('quique'),izq=espejo(q.lado[1]);izq.esc=.7;
 vecinos.quique=q.frente[1];vistas.quique={frente:q.frente[1],espalda:q.espalda[1],der:q.lado[1],izq};
 andares.quique={frente:q.frente,espalda:q.espalda,der:q.lado,izq:q.lado.map(c=>Object.assign(espejo(c),{esc:.7}))}}
HOJAS.anciano={"p":["#1d1622","#453833","#65514a","#d08067","#ffc9ac","#612130","#e59570","#fbb48e","#050407","#3b1721","#7f2c3f","#3d562b","#477275","#3f6ea9","#587937","#f4be2f","#d78745","#345460","#274679","#30598f","#ca1cb7","#b56c6e","#90225c","#8c552a","#654122","#a51674","#480047","#502d14","#922d81","#28335b","#27263d","#bf1f94","#9e5f59","#640068","#c06a4a","#78772a","#fbc34d","#ad6429","#3a3444","#b4b8c8","#dfe2ea","#8a8ea2","#8a6448","#6a4a36","#4c3428","#f4efe4","#56525e","#3c3846"],"c":[[".........aaaaaa.........","......aOOOOOOOOOOa......",".....aNOOOOONNNNNNa.....","....aaNNNNNNNNPNPNNa....","....aNPNONNNNNNNNNNPa...",".....aNNNONNNNNNNNONa...","....aPNNNNOONNONOONNPa..","....aNNNNNNNNNNNNNNPPa..","...aNNPNNNNPNNNPNNPPPa..","...aaaaNNNaaNNadaNNaaa..","....aaaNNadaNadedaNaaa..","....fgaaagdaageeedaagf..","....fdaadMMMgeMMMhaagf..","....aeadMeieMMeieMdaej..",".....aNgMeieMMeieMgaa...","......fggMMMeeMMMggk....",".......dgeeeeegeegg.....","......bbfdeegdeedfbb....",".....bRRQffeeeeffQQRb...",".....bQRQQbTTTTbQQQQb...","....bQQRRQQTTTTQQRQQQcu.","...RebbRbQQTTTTQQRRRbevS","...ReeaQQQQTTTTQQQbaeevS","...SeeabbbbUUUUbbbVaeevz","....RRabUUUUffUUUUUaRRu.","......AbUUfaaaaVUUUa....","......Abjja....ajBVa....","......AbVja....aVVVa....",".......Aaa......aaa....."],[".........aaaaaa.........","......aOOOOOOOOOOa......",".....aNOOOOONNNNNNa.....","....aaNNNNNNNNPNPNNa....","....aNPNONNNNNNNNNNPa...",".....aNNNONNNNNNNNONa...","....aPNNNNOONNONOONNNa..","....aNNNNNNNNNNNNNNPPa..","...aNNPNNNNPNNNPNNPPPa..","...aaaaNNNaaNNadaNNaaa..","....aaaNNadaNadedaNaaa..","....fgaaaggaadeeegaagf..","....fgNadMMMgeMMMeaagf..","....jeadMeieMMeieMdaea..",".....aagMeieMMeieMgaj...","......fdgMMMeeMMMggN....",".......dgeeeeegeegdS....","......bbfdeeggeedfbbb...",".....bQQQRReeeeffQRQQb..",".....RRRQQRTTTTRQRRQbgR.","....ReedRQQTTTTQQRRaggR.","....ReeeRQQTTTTQQQa.RR..","....ReeeRQQTTTTQQba.....",".....RRRRbbUUUUbbUa.....",".......aUUUUVVUUUUa.....",".......aVUUfaafUUUa.....","........aBfa..aVjBa.....",".........aa...aVVVa.....","...............aaa......"],[".........aaaaaa.........","......aOOOOOOOOOOa......",".....aNOOOOONNNNNNa.....","....aaNNNNNNNNPNPNNa....","....aNPNONNNNNNNNNNPa...",".....aNNNONNNNNNNNONa...","....aPNNNNOONNONOONNPa..","....aNNNNNNNNNNNNNNPPa..","...aNNPNNNNPNNNPNNPPPa..","...aNaaNNNaaNNadaNNaaa..","....aaaNNadaNadegaNaaa..","....fgaaaggaageeedaagf..","....NgaadMMMgeMMMhaagf..","....aeadMeieMMeieMdaej..",".....aagMeieMMeieMgNa...","......fggMMMeeMMMggf....","......SggeeeeegeegR.....",".....bRRfgeeggeedfbC....","....bQQQRRReeeeRRQQQb...","...RgbQRbQRTdTTbQQRRR...","...RggaRRQQTTTTQQRdeeR..","....RR.aQQQTTTTQQReeeR..",".......abQQTTTTQQReeeR..",".......aUbbUUUUbbfRRR...",".......aUUUVffUUUUa.....",".......aUUUfaafUUja.....",".......abbba..aBja......",".......aVVja...aa.......","........aaa............."],["..........aaaaaa........",".......aOOOOOOOOOOa.....","......aNOOOOONNNNNNa....",".....aNNPNPNNNNNNNNaa...","....aPNNNNNNNNNNONPNa...","....aNONNNNNNNNOONNa....","...aNNNOONNNNOONNNNPa...","...aNNNNNNNNNNNNNNNNa...","...aNNNNNNNNNNNNNNNNNa..","...aaNNNNNNNNNNNNNNaNa..","...aaaNNNNNNNNNNNNaaa...","...fdaaNNNNNNNNNNaagf...","...fgaaaaNNNNNNaaaagf...","....faaaaaaaaaaaaaaf....",".....aaaaaaaaaaaaaa.....","......aaaaaaaaaaaa......","......baaaaaaaaaab......",".....bbQaRRRRRRaQRb.....","....bQQQQQQQQQQQQQQb....","....bQQQQQQQQQQQQQQb....","...bQQQQQQQQQQQQQQQQcu..","..QebQQQQQQQQQQQaQQbevQ.","..ReebbRRRRRRRRRabaeevR.","..FvvabSRRRRRRRRaVavGCu.","...RRabUSSSSSSSSVUaRRu..",".....AcUUbaaaafUUUa.....",".....Abjja....abjVa.....",".....AbVja....aBVVa.....","......Haa......aaa......"],["..........aaaaaa........",".......aOOOOOOOOOOa.....","......aNOOOOONNNNNNa....",".....aNNPNPNNNNNNNNaa...","....aPNNNNNNNNNNONPNa...","....aNONNNNNNNNOONNa....","...aNNNOONNNNOONNNNPa...","...aNNNNNNNNNNNNNNNNa...","...aNNNNNNNNNNNNNNNNNa..","...aaNNNNNNNNNNNNNNaNa..","...aaaNNNNNNNNNNNNaaa...","...fgaaNNNNNNNNNNaagf...","...fgaaaaNNNNNNaaaagf...","....faaaaaaaaaaaaaaf....",".....aaaaaaaaaaaaaa.....","......aaaaaaaaaaaa......",".....bbaaSSSSSSaabb.....","....bRQQSQQQQQQSQQRb....","...QbQQaQQQQQQQQaQQQb...","...QdQQQQQQQQQQQaQQbgQ..","...QggaaQQQQQQQQaaQggQ..","....QQaaQQQQQQQQaaQQQ...","......aaRRRRRRRRaa......","......aUSSSSSSSbUa......","......aUUUVVfUUUUa......","......aVVfaaaaBVba......","......abjja...aaa.......","......ajjja.............",".......aaa.............."],["..........aaaaaa........",".......aOOOOOOOOOOa.....","......aNOOOOONNNNNNa....",".....aNNPNPNNNNNNNNaa...","....aPNNNNNNNNNNONPNa...","....aNONNNNNNNNOONNa....","...aNNNOONNNNOONNNNPa...","...aNNNNNNNNNNNNNNNNa...","...aNNNNNNNNNNNNNNNNNa..","...aaNNNNNNNNNNNNNNaNa..","...aaaNNNNNNNNNNNNaaa...","...NdaaNNNNNNNNNNaagf...","...fgaaaaNNNNNNaaaagf...","....faaaaaaaaaaaaaaf....",".....aaaaaaaaaaaaaa.....","......aaaaaaaaaaaa......",".....bbaaSSSSSSaabb.....","....bRQRaQQQQQQSQQRb....","...bQQQQQQQQQQQQaQQQb...","..QhbQQQQQQQQQQQaQQgQ...","..QhhQaQQQQQQQQQaaggQ...","..QQQfaQQQQQQQQQaaQQ....","......aRRRRRRRRRaa......","......aUSSSSSSSbUa......","......aUUUUfUUUUUa......","......afVbaaaaVVfa......",".......aaa...ajjba......",".............ajjja......","..............aaa......."],["........................","..........aaaaaa........",".......aOOOOOOOOOOa.....","......aNOOOOONNNNNNa....",".....aNNNNNNNNNNNNNNa...","....aPNONNNNNNNNONPa....","....aNNOONNNNNNONNNa....","...aNNNNNNOONONNNNNPa...","...aNNNNNNNNNNNNPNNNa...","...aaNNNNNNNNNNNaaaNa...","...aaaNNNNNNNNNadeaaa...","...aaaaNNNaNNaadeeIaa...","...aaaaaaaaaNadMMMea....","....aaaaaaaaaGMgieMk....","....aaaaaeeaagMeieMk....",".....aaaaeedaeeMMMek....","......aaaagggeeeeeR.....","......aaaaRRggeedR......",".....aQQQRQQQbTRR.......","....aQQQaaQQbQQTR.......","....aRRRaRQQSQQTa.......","....aQQQaQQQbQQTa.......","....aQQQReeeRQQTa.......","....aRRRReeeRQQTa.......",".....aaaagggfbba........","........aRRRUUa.........",".........aUUUfa.........",".........ajbVVfa........","..........aaaaa........."],["........................","..........aaaaaa........",".......aOOOOOOOOOOa.....","......aNOOOOONNNNNNa....",".....aNNNNNNNNNNNNNNa...","....aPNONNNNNNNNONPa....","....aNNOONNNNNNONNNa....","...aNNNNNNOONONNNNNNa...","...aNNNNNNNNNNNNPNNNa...","...aaNNNNNNNNNNNaaaNa...","...aaaNNNNNNNNNadeaaa...","...aaaaNNNaNNNadeeGaa...","...aaaaaaaaaNagMMMea....","....aaaaaaaaaGMgieMk....","....aaaaaeeaagMeieMk....",".....aaaaeedaeeMMMek....","......aaaagggeeeeeR.....",".....aaaacRRggeegR......","....aQQQQRRQbSGRR.......","...aQQRRaRQbQRTR........","...aRRRQaRQQbRRR........","...aQQQQRbQQQeeeR.......","...aRQQRQQbbfeeeR.......","....aaaaRQQbReeeR.......",".....afUbbbbbRRRVaaa....","....abUUUUUUUVVVVfUa....","....afbUUUaaaaVVbfaa....","....abbVaa....aVfa......",".....aaa.......aa......."],["........................","..........aaaaaa........",".......aOOOOOOOOOOa.....","......aNOOOOONNNNNNa....",".....aNNNNNNNNNNNNNNa...","....aPNONNNNNNNNONPa....","....aNNOONNNNNNONNNa....","...aNNNNNNOONONNNNNPa...","...aNNNNNNNNNNNNPNNNa...","...aaNNNNNNNNNNNaaaNa...","...aaaNNNNNNNNNadeaaa...","...aaaaNNNaNNaadeedaa...","...aaaaaaaaaNagMMMea....","....aaaaaaaaavMgieMk....","....aaaaaeeaadMeieMk....",".....aaaaeedaeeMMMek....","......aaaaggdeeeeeR.....",".....aaaaaRRggeedR......","....aQQQQRQQQbTff.......","...aQQSRaRQQRQRRR.......","...aRRQQaRQQQbgeeR......","...aQQQQaQbQQQeeeR......","...aQQQRQQQbbReegR......","....aaaaQQQQQTRRR.......",".....afUbbbbbLaVaaa.....","....aBUUUUUUVjVVVVUa....","....aBUUUUaaaaVVbVa.....","....aUbaaa....aVBa......",".....aa........aa......."]]};
{const q=juego('anciano'),izq=espejo(q.lado[1]);izq.esc=.7;vecinos.anciano=q.frente[1];vistas.anciano={frente:q.frente[1],espalda:q.espalda[1],der:q.lado[1],izq}}
// vecinos dibujados sobre la hoja del protagonista: peinado, ropa y colores propios
{const L='abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ',LINEA='#1d1622';
// id: [peinado, falda, gafas, {o pelo oscuro,a pelo,c brillo, j/K/J/L ropa, N/n abajo, u detalle}]
const VEC={marta:['largo',1,0,'#1e1a26 #3a3248 #5c5070 #2c5a3a #43804c #5aa060 #80c47e #3a3c5a #5a5e86 #e0604c'],
 remedios:['mono',1,1,'#77767e #cfcdd2 #f4f2f4 #5a3a68 #7a548a #9a70a8 #bc94c6 #4e3a58 #6e5480 #8a5a3c'],
 hortelana:['largo',1,0,'#5a2e18 #9a5228 #c4743c #8a6a24 #c09430 #e0b040 #f4d070 #4a5a34 #6c7e4c #f4eee8'],
 nino:['corto',0,0,'#1e1a26 #34304a #565070 #1f5a5a #2c8884 #3aa8a0 #6cd0c4 #4a3a2e #6e5a46 #f4eee8'],
 mama:['largo',1,0,'#4a241c #8a4030 #b86048 #8a3a5a #c05c7c #e07898 #f4a0b8 #3a4466 #56648c #f4eee8'],
 ione:['mono',0,1,'#4a2e22 #6b4634 #9a6a50 #7c8a9a #d4d8de #f6f4ee #ffffff #34405a #54668a #4a8a7a'],
  cuidadora:['mono',1,0,'#5a2a22 #a8503c #d8785c #2c5a5a #44898a #58a8a0 #8cd0c4 #3a3c5a #5a5e86 #f4eee8'],
 tendera:['largo',1,1,'#1e1a26 #3a2a30 #6a4a50 #7a4a1e #b07420 #eeb044 #ffd470 #3a4466 #56648c #f4eee8'],
 barquero:['corto',0,0,'#3a2a20 #6a4a34 #94704c #24406a #30588c #4474ac #70a0d0 #3a3a40 #56565e #f4eee8'],
 madreq:['largo',1,0,'#1e1a26 #2e2638 #54486a #8a3a3c #c25a58 #e07a70 #f4a098 #3a3c5a #5a5e86 #f4eee8'],
 pescadora:['mono',1,0,'#5a4a3a #9a8468 #c4b090 #2f5580 #4078b0 #5a9ad8 #8cc0ee #4a3a2e #6e5a46 #f4eee8'],
 jardinera:['mono',1,0,'#6a2a10 #b85020 #e07a38 #2f6a44 #47904c #5cae68 #8cd088 #5a4a34 #7e6c4c #f8d048']};
function vecino(id,n){const[pelo,falda,gafas,col]=VEC[id],[o,a,c,j,K,J,Lc,N,nn,u]=col.split(' '),H=HOJAS.leo.c[n],W=H[0].length,ALTO=4,vista=n/3|0;
 const g=[...Array(ALTO)].map(()=>Array(W).fill(null)).concat(H.map(f=>[...f].map(k=>k=='.'?null:HOJAS.leo.p[L.indexOf(k)])));
 const pon=(x,y,v)=>{if(g[y]&&x>=0&&x<W)g[y][x]=v};
 const ropa={n:J,s:K,t:J,D:j,r:K,m:K,o:J,l:K,k:K,w:j,p:u,q:u,x:N,y:nn,E:j,K:u,J:j};
 H.forEach((f,y)=>[...f].forEach((k,x)=>{if(k=='.')return;const Y=y+ALTO;
  if(y<16&&'abc'.includes(k)){const borde=[[1,0],[-1,0],[0,1],[0,-1]].some(([dx,dy])=>(H[y+dy]?.[x+dx]??'.')=='.');
   pon(x,Y,k=='c'?c:k=='b'?a:borde||y>=9?LINEA:o)}
  else if(y>=16&&ropa[k])pon(x,Y,ropa[k])}));
 // coronilla redonda en vez de los mechones
 const top=g.findIndex(f=>f.some(v=>v));g[top].fill(null);g[top+1].fill(null);
 const t=top+2,x0=g[t+1].findIndex(v=>v),x1=W-1-[...g[t+1]].reverse().findIndex(v=>v);
 const raya=(y,i,d,v)=>{g[y].fill(null);for(let x=i;x<=d;x++)g[y][x]=x==i||x==d?LINEA:v};
 raya(t-2,x0+5,x1-5,LINEA);raya(t-1,x0+2,x1-2,c);raya(t,x0+1,x1-1,a);for(let x=x0+3;x<x0+9;x++)g[t][x]=c;
 // espalda lisa, sin mochila
 if(vista==1)for(let y=18+ALTO;y<23+ALTO;y++)g[y]=g[y].map(v=>[J,K,j,u].includes(v)?(y==22+ALTO?K:J):v);
 const alto=ALTO+(n%3==1?0:0);
 if(pelo=='largo'){
  // ancho real de la cabeza, para que la melena salga de ella
  let xa=W,xb=0;for(let y=alto+5;y<=alto+12;y++)g[y].forEach((v,x)=>{if(v){xa=Math.min(xa,x);xb=Math.max(xb,x)}});
  // mancha de pelo: tramos [desde,hasta] por fila, con contorno, brillo y puntas
  const mancha=(y0,tramos,tono)=>{const m=new Set();tramos.forEach((t,k)=>{for(let i=0;i<t.length;i+=2)for(let x=t[i];x<=t[i+1];x++)m.add(x+','+(y0+k))});
   for(const p of m){const[x,y]=p.split(',').map(Number),borde=!m.has((x-1)+','+y)||!m.has((x+1)+','+y)||!m.has(x+','+(y+1));
    pon(x,y,borde&&y>y0+1?LINEA:tono(x,y-y0))}};
  if(vista==0){ // dos caidas anchas que enmarcan la cara y se abren abajo
   const ancho=[[1,3],[0,3],[0,3],[-1,3],[-1,3],[-1,3],[-1,3],[-2,3],[-2,3],[-2,3],[-2,4],[-1,4],[0,3],[1,2]];
   mancha(alto+7,ancho.map(([i,d])=>[xa+i,xa+d,xb-d,xb-i]),(x,k)=>{const d=Math.min(x-xa,xb-x);return d>=3?o:d==0&&k>2&&k<9?c:a})}
  if(vista==1){const corte=[[0,0],[0,0],[-1,1],[-1,1],[-1,1],[-1,1],[-2,2],[-2,2],[-2,2],[-2,2],[-2,2],[-1,1],[0,0],[2,-2],[5,-5]];
   mancha(alto+8,corte.map(([i,d])=>[xa+i,xb+d]),(x,k)=>k>2&&(x-xa)%5==2?c:k>9&&(x-xa)%5==0?o:a)}
  if(vista==2){const lado=[[1,6],[0,7],[0,7],[-1,7],[-1,7],[-1,7],[-2,7],[-2,7],[-2,7],[-2,7],[-2,6],[-1,6],[0,5],[1,4]];
   mancha(alto+8,lado.map(([i,d])=>[xa+i,xa+d]),(x,k)=>x-xa>=5?o:x-xa==1&&k>2?c:a)}}
 if(pelo=='mono'){const cx=vista==2?x0+5:(x0+x1+1)>>1;
  // bola redonda con brillo arriba y la goma en la base
  [[-2,1],[-4,3],[-5,4],[-5,4],[-4,3],[-3,2]].forEach(([i,d],k)=>{for(let x=i;x<=d;x++){const borde=x==i||x==d||k==0;
   pon(cx+x,t-6+k,borde?LINEA:k==5?LINEA:k==4?o:x<-1&&k<3?c:x>2?o:a)}});
  pon(cx-2,t-5,c);pon(cx-1,t-5,c);pon(cx+1,t-4,o);pon(cx,t-3,o)}
 if(falda){const y0=alto+22,fila=g[y0],i=fila.findIndex(v=>v),d=W-1-[...fila].reverse().findIndex(v=>v);
  for(let k=0;k<4;k++){const a_=Math.max(i+2-k,5),b=Math.min(d-2+k,W-6);for(let x=a_;x<=b;x++)pon(x,y0+k,x==a_||x==b||k==3?LINEA:(x-a_)%4==2?N:nn)}}
 if(gafas&&vista!=1){const ojos=[];for(let x=0;x<W;x++)for(let y=alto+8;y<alto+18;y++)if(HOJAS.leo.c[n][y-ALTO][x]=='i'){ojos.push([x,y]);break}
  const M='#3a3444';for(const[x,y]of ojos.slice(0,vista==2?1:2)){for(const d of[-1,0,1]){pon(x+d,y-1,M);pon(x+d,y+2,M)}for(const d of[0,1]){pon(x-2,y+d,M);pon(x+2,y+d,M)}}
  if(vista==0&&ojos[1])for(let x=ojos[0][0]+3;x<ojos[1][0]-2;x++)pon(x,ojos[0][1],M)}
 return g}

const lienzo=(id,n)=>{const m=vecino(id,n),c=hoja(m[0].length*3,m.length*3+3),x=c.getContext('2d');c.esc=id=='nino'?.6:.7;
 m.forEach((f,j)=>f.forEach((v,i)=>{if(v){x.fillStyle=v;x.fillRect(i*3,j*3+3,3,3)}}));return c};
for(const id in VEC){const fr=lienzo(id,1),der=lienzo(id,7),izq=espejo(der);izq.esc=der.esc;vecinos[id]=fr;vistas[id]={frente:fr,espalda:lienzo(id,4),der,izq}}}
const conLuz2=luz=>juego('leo',luz);
ruta.arbol=brasal.pino;
for(const e of cosas)if(e[0]==ARBOL){e[0]=brasal.pino;e[1]-=4}
return{andares,brasal,puerto:brasal.puerto,conLuz:conLuz2,farola:FAROLA,vistas,agua,muebles,sala,ruta,mapa:G.map(f=>f.join('')),suelo,cosas,chico,vecinos,
 // personajes en el mapa: [id, columna, fila]
 gente:[['marta',4,10],['remedios',10,10],['quique',9,20]],
 inicio:{x:3,y:19},vuelta:[13,11],
 // puertas en las que se entra: [columna, fila, sala]
 puertas:[[3,18,'casa'],[7,4,'lab'],[2,9,'marta'],[11,9,'abuela'],[11,18,'quique']],
 textos:{...Object.fromEntries(FAROLAS.map(p=>[p.join(),['',['Una farola. Se enciende al anochecer.']]])),  '13,10':['Cartel',['Valdesol. Al este: Ruta 1.']],'9,8':['',['Un banco a la sombra del roble.']],'5,18':['',['Tu buzón. Está vacío.']],'7,10':['',['El roble es más viejo que el pueblo.']],'6,10':['',['El roble es más viejo que el pueblo.']],'8,10':['',['El roble es más viejo que el pueblo.']],
  '4,10':['Marta',['¡Buenos días, Leo! La profesora ha preguntado por ti.']],'9,20':['Quique',['En el río vi algo brillar. ¡Te lo juro!']],'10,10':['Abuela Remedios',['Cuida de tu criatura y ella cuidará de ti, cielo.']]}}})();

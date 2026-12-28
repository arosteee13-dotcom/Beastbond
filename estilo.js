// estilo nuevo del pueblo: un punto de dibujo = 3 píxeles del mundo, contorno y tres tonos como el protagonista
// para quitarlo: borrar <script src="estilo.js"> de index.html
(()=>{
const V=VALDESOL;
const lienzo=(w,h,f)=>{const c=document.createElement('canvas');c.width=w;c.height=h;const g=c.getContext('2d');g.imageSmoothingEnabled=false;f?.((x,y,w,h,col)=>{g.fillStyle=col;g.fillRect(x,y,w,h)},g);return c};
// amplía x3 y lo marca para pintarse 1:1
const x3=a=>a; // dibujos a tamaño nativo: el juego los pinta a x2 como antes
const fino=(w,h,f,sx=2,sw=w-4)=>{const o=lienzo(w,h,f),d=o.getContext('2d').getImageData(0,0,w,h).data,hay=(x,y)=>x>=0&&y>=0&&x<w&&y<h&&d[(y*w+x)*4+3]>0;
 return x3(lienzo(w,h,(r,g)=>{r(sx,h-4,sw,3,'rgba(20,60,50,.3)');
  for(let y=0;y<h;y++)for(let x=0;x<w;x++)if(!hay(x,y)&&(hay(x-1,y)||hay(x+1,y)||hay(x,y-1)||hay(x,y+1))){g.clearRect(x,y,1,1);r(x,y,1,1,'#1d1622')}
  g.drawImage(o,0,0)}))};

// casas: cuerpo de piedra y madera, tejado de tejas [luz, medio, sombra, oscuro]
const TEJA={rojo:['#e8685c','#c8404a','#a83040','#902838'],azul:['#78a8e0','#4a7cc0','#3a64a0','#2c4c80'],verde:['#70c0a0','#489c80','#387c68','#285c50']};
function casa(W,H,T,cupula){const [L,M,S,O]=TEJA[T],tz=cupula?14:0,A=H-tz,techo=A-36,base=H-6;
 return fino(W,H,r=>{
  if(cupula){const cx=Math.round(W*.24);[[8,1],[16,3],[20,6],[24,10]].forEach(([w,y],i,a)=>r(cx-w/2,y+2,w,(a[i+1]?.[1]??20)-y,'#dce8ee'));r(cx-2,3,3,17,'#8aa8b8');r(W-22,4,2,16,'#8c8494');r(W-26,4,10,3,'#c4bccc')}
  else{r(W-24,3,9,14,'#b06a54');r(W-24,3,3,14,'#d08870');r(W-18,3,3,14,'#864838');r(W-25,2,11,3,'#c4bccc')}
  r(5,tz+6,W-10,3,L);
  for(let f=0,y=tz+9;y<tz+techo;f++,y+=7){const x=f?1:3,w=W-x*2,h=Math.min(7,tz+techo-y);r(x,y,w,h,M);r(x,y,3,h,L);r(x+w-5,y,5,h,S);r(x,y+h-2,w,2,O);
   for(let t=x+(f%2?4:8);t<x+w-4;t+=8){r(t,y,1,h-1,O);r(t+1,y,2,h-2,L)}}
  r(1,tz+techo,W-2,3,'#3b1721');
  const p=tz+techo+3,alto=base-p,d=Math.round(W/2)-12;
  // pared blanca con zócalo lila y pilares ocres
  r(4,p,W-8,alto+2,'#404868');r(6,p,W-12,alto,'#d0d8e8');r(6,p+alto-8,W-12,8,'#9898d0');r(6,p,W-12,2,'#8c90a8');
  for(const x of[d-10,d+25]){r(x,p,9,alto,'#787c8c');r(x+1,p,7,alto,'#c8b070');r(x+1,p,2,alto,'#e0cc90')}
  // ventanas de cuatro cristales (los dos azules se encienden de noche)
  const v=x=>{r(x,p+5,22,15,'#404868');r(x+2,p+7,18,5,'#5888c0');r(x+2,p+13,18,5,'#80b0e8');r(x+10,p+7,2,11,'#404868')};
  if(cupula)for(const x of[10,35,W-57,W-32])v(x);else for(const x of[10,W-32])v(x);
  // puerta azul de paneles, pomo blanco a la izquierda
  r(d,p,24,alto,'#787c8c');r(d+2,p+1,20,alto+1,'#404868');r(d+3,p+3,18,alto-1,'#6c9cd4');r(d+3,p+3,18,2,'#4870a8');
  r(d+7,p+3,1,alto-1,'#385890');r(d+16,p+3,1,alto-1,'#385890');for(const y of[9,15])r(d+8,p+y,8,2,'#4870a8');
  r(d+4,p+15,3,3,'#f4f8fc');r(d+4,p+18,3,1,'#9898d0');r(d,base,24,3,'#8c90a8')},3,W-6)}

const valla=n=>{const w=Math.round(n*32/3);return fino(w,22,r=>{for(const y of[6,13]){r(1,y,w-2,4,'#a8683c');r(1,y,w-2,1,'#d89c64');r(1,y+3,w-2,1,'#7e4a2a')}
 const m=Math.max(2,Math.round(w/21));for(let i=0;i<m;i++){const x=1+Math.round(i*(w-10)/(m-1));r(x+1,2,6,1,'#f0c890');r(x,3,8,17,'#c2855a');r(x,3,2,17,'#e4ac74');r(x+6,3,2,17,'#8c5632');r(x+3,8,1,4,'#8c5632')}})};
const poste=fino(8,70,r=>{r(3,2,2,64,'#a8683c');for(let y=2;y<60;y+=15){r(1,y,6,12,'#c2855a');r(1,y,2,12,'#e4ac74');r(5,y,2,12,'#8c5632')}},1,6);
const buzon=fino(18,30,r=>{r(7,17,4,11,'#a8683c');r(7,17,1,11,'#d89c64');r(10,17,1,11,'#7e4a2a');
 r(4,3,9,1,'#e8685c');r(3,4,11,1,'#e8685c');r(2,5,13,12,'#c8404a');r(2,5,3,12,'#e8685c');r(12,5,3,12,'#902838');r(2,16,13,2,'#902838');
 r(5,8,7,2,'#3b1721');r(5,10,7,1,'#f0988c');r(8,13,2,2,'#f4be2f');r(15,6,2,9,'#f4be2f');r(14,6,1,4,'#f4be2f')},4,11);
const cartel=fino(26,26,r=>{for(const x of[5,18]){r(x,14,3,10,'#a8683c');r(x,14,1,10,'#d89c64')}
 r(2,4,22,13,'#c2855a');r(2,4,22,2,'#e4ac74');r(2,15,22,2,'#8c5632');for(const y of[8,11])r(5,y,16,1,'#3b1721')});
const banco=fino(32,20,r=>{for(const x of[4,25]){r(x,8,3,11,'#7e4a2a')}
 r(2,3,28,4,'#c2855a');r(2,3,28,1,'#e4ac74');r(1,11,30,4,'#c2855a');r(1,11,30,1,'#e4ac74');r(1,14,30,1,'#8c5632')});
const farola=(L,C,D)=>fino(18,36,r=>{r(8,2,2,2,'#598aa8');r(5,4,8,2,'#477275');r(3,6,12,2,'#345460');r(3,6,5,1,'#6a98a0');
 r(4,8,10,10,L);r(5,9,4,7,C);r(12,8,2,10,D);r(8,8,1,10,'#345460');r(3,18,12,2,'#345460');r(6,20,6,2,'#477275');
 r(7,22,4,8,'#345460');r(7,22,1,8,'#6a98a0');r(10,22,1,8,'#274050');r(5,28,8,3,'#477275');r(4,31,10,3,'#345460');r(4,31,4,1,'#6a98a0')},3,13);
const luzF=farola('#f8d048','#fff2a8','#d8982c');luzF.farola=true;luzF.apagada=farola('#6a7894','#8c9ab4','#525e78');

// árboles: el de la imagen, a dos tamaños
const pino=lienzo(40,48),roble=lienzo(96,96);
{const im=new Image();im.onload=()=>{const W=im.width,H=im.height,D=lienzo(W,H,(r,g)=>g.drawImage(im,0,0)).getContext('2d').getImageData(0,0,W,H).data,k=W/848;
 const fondo=new Uint8Array(W*H),cola=[],mete=n=>{const i=n*4;if(!fondo[n]&&D[i+1]>150&&D[i+2]>115&&D[i]<170){fondo[n]=1;cola.push(n)}};
 for(let x=0;x<W;x++){mete(x);mete((H-1)*W+x)}for(let y=0;y<H;y++){mete(y*W);mete(y*W+W-1)}
 while(cola.length){const n=cola.pop(),x=n%W;if(x)mete(n-1);if(x<W-1)mete(n+1);if(n>=W)mete(n-W);if(n<W*(H-1))mete(n+W)}
 const vale=(x,y)=>{const i=(y*W+x)*4,r=D[i],g=D[i+1],b=D[i+2],Y=y/k,X=x/k;
  if(fondo[y*W+x]||Y>855&&((r>g*.85&&b<g*.68)||X<265||X>590)||Y>950&&(X<340||X>505)||Y>1040)return null;return[r,g,b]};
 for(const[dest,AW]of[[pino,40],[roble,128]]){const AH=dest.height,p=822/AW*k,N=AH-6,T=0;
  const a=lienzo(AW,AH,r=>{const rx=Math.round(AW*.37),ry=Math.round(AW*.1);for(let y=-ry;y<=ry;y++){const w=Math.round(rx*Math.sqrt(1-(y/(ry+.5))**2));r((AW>>1)-w,AH-6+y,w*2,1,'rgba(20,60,50,.3)')}
   for(let j=0;j<N;j++)for(let i=0;i<AW;i++){const n=new Map();let si=0,no=0;
    for(let v=.2;v<1;v+=.2)for(let u=.2;u<1;u+=.2){const x=(14*k+(i+u)*p)|0,y=(183*k+(j+v)*p)|0,c=x<W&&y<H?vale(x,y):null;if(!c){no++;continue}si++;const key=c.map(a=>a>>4).join(),e=n.get(key)||[0,c];e[0]++;n.set(key,e)}
    if(si<=no)continue;let[cr,cg,cb]=[...n.values()].sort((a,b)=>b[0]-a[0])[0][1];if(cg>cr){cr*=.95;cg=Math.min(255,cg*1.14);cb*=1.02}r(i,T+j,1,1,`rgb(${cr|0},${cg|0},${cb|0})`)}});
  const g=dest.getContext('2d');g.imageSmoothingEnabled=false;g.drawImage(a,0,0,dest.width,dest.height)}};
 im.src=ARBOL_PNG}

// cambia cada dibujo del pueblo por el nuevo, centrado en el mismo sitio y apoyado en la misma línea
const pon=(c,x,b,w)=>[c,x+w/2-c.width/2,b];
const tejas=['azul','rojo','verde','rojo'];let n=0;const vallas=[],otros=[];
for(const e of V.cosas){const[c,x,b]=e,w=c.width,h=c.height;
 if(c==V.farola)otros.push(pon(luzF,x,b,w));
 else if(w==168)otros.push(pon(casa(168,116,'verde',true),x,b,w));
 else if(w==112)otros.push(pon(casa(112,100,tejas[n++%4]),x>240&&b<400?x+32:x,b,w)); // la de arriba a la derecha, una casilla mas al este: espejo de la azul
 else if(w==128)otros.push(pon(roble,x,b,w));
 else if(w==40)otros.push(pon(pino,x,b,w));
 else if(w==12)otros.push(pon(poste,x,b,w));
 else if(w==20)vallas.push(x>240?[c,x+12,b]:e); // vallas en espejo
 else if(w==36)otros.push(pon(cartel,x-128,320,w)); // casilla 9,9, con las patas en el borde de abajo de la casilla
 else if(w==24&&h==32)otros.push(pon(buzon,x,b,w));
 else if(w==44)otros.push(pon(banco,x,b,w));
 else otros.push(e)}
// las vallas seguidas se dibujan de una pieza
vallas.sort((a,b)=>a[2]-b[2]||a[1]-b[1]);
for(let i=0,j;i<vallas.length;i=j){for(j=i+1;j<vallas.length&&vallas[j][2]==vallas[i][2]&&vallas[j][1]-vallas[j-1][1]==16;j++);otros.push([valla(j-i),vallas[i][1],vallas[i][2]])}
// falta un árbol en la esquina de abajo a la izquierda (0,21)
otros.push([pino,-4,716]);
V.cosas.splice(0,V.cosas.length,...otros);
// las farolas no se pueden pisar
for(const p of Object.keys(V.textos)){const[x,y]=p.split(',').map(Number);if(V.textos[p][1]?.[0]?.startsWith('Una farola'))V.mapa[y]=V.mapa[y].slice(0,x)+'x'+V.mapa[y].slice(x+1)}

// el cartel va junto a la casa, en 13,9: con él se mudan su colisión y su texto
const casilla=(x,y,c)=>V.mapa[y]=V.mapa[y].slice(0,x)+c+V.mapa[y].slice(x+1);
for(let y=7;y<=9;y++){casilla(10,y,'.');casilla(13,y,'x')} // la casa roja se corre con su puerta
V.puertas.find(p=>p[2]=='abuela')[0]=12;
casilla(13,10,'.');casilla(9,9,'x');V.textos['9,9']=V.textos['13,10'];delete V.textos['13,10'];
// farola de abajo en espejo (9,20); Quique se aparta a 10,20
for(const e of V.cosas)if(e[0]==luzF&&e[1]>11*32&&e[2]>640)e[1]-=64;
V.textos['10,20']=V.textos['9,20'];V.textos['9,20']=V.textos['11,20'];delete V.textos['11,20'];
casilla(11,20,'.');casilla(9,20,'x');V.gente.find(g=>g[0]=='quique')[1]=10;

// banco: sale de debajo del roble y va junto al río, en 5,12
for(const e of V.cosas){if(e[0].width==32&&e[0].height==20){e[1]=5*32;e[2]=412}
 // el pino de debajo de la salida baja un poco para que se vea el camino
 if(e[0]==pino&&e[1]>13*32&&e[2]>400&&e[2]<415)e[2]=422}
casilla(14,10,'N'); // la salida ocupa las dos filas del camino
casilla(9,8,'.');casilla(5,12,'x');V.textos['5,12']=['',['Un banco junto al río.']];delete V.textos['9,8'];
// camino de tierra hasta la salida, y fuera la pasarela suelta (se copia el río de al lado)
{const g=V.suelo.getContext('2d');g.fillStyle='#e8d095';g.fillRect(384,326,96,60);g.drawImage(V.suelo,388,412,36,72,352,412,36,72)}
casilla(11,14,'a');

// pueblo mas ancho: una columna nueva a cada lado (todo lo del pueblo se corre V.dx al este)
{V.dx=1;
 for(let y=0;y<22;y++){const f=V.mapa[y],borde=y==0||y==21,rio=y==13||y==14;
  V.mapa[y]=f[0]+(borde?'T':rio?'a':'.')+f.slice(1,14)+(borde?'T':rio?'a':y==6?'x':'.')+f[14]}
 const t={};for(const p in V.textos){const[x,y]=p.split(',').map(Number);t[(x+1)+','+y]=V.textos[p];delete V.textos[p]}Object.assign(V.textos,t);
 for(const q of V.gente)q[1]++;for(const p of V.puertas)p[0]++;V.inicio.x++;V.vuelta[0]+=2;
 // el cartel, pegado a la salida hacia la Ruta 1: casilla 15,9
 casilla(10,9,'.');casilla(15,9,'x');V.textos['15,9']=V.textos['10,9'];delete V.textos['10,9'];
 for(const e of V.cosas){const[c,x]=e,cx=x+c.width*(c.k||2)/4;
  if(c==cartel)e[1]=15*32+16-c.width*(c.k||2)/4;else e[1]+=cx<30?0:cx>450?64:32}
 // arboles en los huecos que quedan arriba y abajo
 for(const[x,b]of[[30,32],[474,32],[30,716],[474,716]])V.cosas.push([pino,x,b]);
 const n=lienzo(544,704),g=n.getContext('2d');g.imageSmoothingEnabled=false;
 for(const[de,w,a]of[[0,32,0],[32,32,32],[32,416,64],[416,32,480],[448,32,512]])g.drawImage(V.suelo,de,0,w,704,a,0,w,704);
V.suelo=n;
 // el laboratorio retrocede una casilla; su puerta sube con el
for(const e of V.cosas)if(e[0].width==168&&e[0].height>100)e[2]-=32;
{const r=V.mapa.map(f=>f.split(''));for(let y=2;y<=5;y++)for(let x=6;x<=10;x++)r[y][x]=y<=4?'x':'.';r[2][6]=r[2][10]='x';V.mapa=r.map(f=>f.join(''))}
V.puertas.find(p=>p[2]=='lab')[1]=4;
// vallas de la fila 6: se rehacen juntas, una tapia a cada lado de la puerta de la plaza
V.cosas=V.cosas.filter(e=>!(e[2]==218&&e[0].height<=24&&e[0]!==pino));
for(const[a,b]of[[64,224],[288,448]])V.cosas.push([valla((b-a)/16),a,218]);
const agua=V.agua;V.agua=(c,ms)=>{c.save();c.translate(64,0);agua(c,ms);c.restore()}}

// suelo: se repintan la hierba y la tierra; lo demás (losas, agua) se conserva
function repinta(S,hi=[],ti=[]){const O=S.getContext('2d').getImageData(0,0,S.width,S.height).data,AN=S.width,AL=S.height;
const HI=['#8fce72','#99d67a','#6fb45e','#b4e68c','#79b862',...hi],TI=['#e8d095','#c9a76a','#d3b578','#f6e6b4',...ti];
const hex=(x,y)=>{const i=(y*S.width+x)*4;return'#'+[0,1,2].map(n=>O[i+n].toString(16).padStart(2,'0')).join('')};
const tipo=new Uint8Array(AN*AL),orig=Array(AN*AL);
for(let y=0;y<AL;y++)for(let x=0;x<AN;x++){const c=hex(x,y);orig[y*AN+x]=c;tipo[y*AN+x]=HI.includes(c)?1:TI.includes(c)?2:0}
const azar=(x,y)=>{let h=(x*374761393+y*668265263)|0;h=(h^(h>>>13))*1274126177|0;return((h^(h>>>16))>>>0)/4294967296};
const es=(x,y,t)=>x<0||y<0||x>=AN||y>=AL||tipo[y*AN+x]==t;
return lienzo(AN,AL,r=>{
 r(0,0,AN,AL,'#78c8a0');
 for(let y=0;y<AL;y+=9)for(let x=0;x<AN;x+=13){const a=azar(x,y);if(a<.3){const dx=x+(a*30|0),dy=y+(a*23|0);r(dx+2,dy,7,1,'#70c09a');r(dx,dy+1,11,3,'#70c09a');r(dx+3,dy+4,6,1,'#70c09a')}}
 for(let y=2,f=0;y<AL;y+=10,f++)for(let x=(f%2)*6+1;x<AN;x+=12){const a=azar(x,y),px=x+(a*4|0),py=y+(azar(y,x)*4|0);
  if(a<.62){for(const[dx,dy]of[[0,2],[2,0],[4,1]]){r(px+dx,py+dy,1,4-dy,'#a4e4b4');r(px+dx+1,py+dy+1,1,3-dy,'#54a880')}r(px,py+4,6,1,'#60b088')}
  else if(a>.975){r(px+1,py,1,3,'#f4fbf4');r(px,py+1,3,1,'#f4fbf4');r(px+1,py+1,1,1,'#f4be2f')}}
 const borde=(x,y,n)=>es(x-n,y,1)||es(x+n,y,1)||es(x,y-n,1)||es(x,y+n,1);
 for(let y=0;y<AL;y++)for(let x=0;x<AN;x++){const t=tipo[y*AN+x];
  if(!t){r(x,y,1,1,orig[y*AN+x]);continue}if(t==1)continue;const f=2+[0,1,2,1,0,0,1,0][(x+y)%8];if(borde(x,y,f))continue;
  r(x,y,1,1,borde(x,y,f+1)?'#a89c60':borde(x,y,f+3)?'#d4c27c':azar(x,y)<.05?'#d8c680':azar(y,x+7)<.03?'#f4e8b0':'#e4d494')}
 for(let y=6;y<AL;y+=13)for(let x=5;x<AN;x+=15){const a=azar(x+1,y+3),px=x+(a*40|0)%9,py=y+(a*97|0)%7;
  if(a<.5&&[[-6,-6],[9,8],[-6,8],[9,-6]].every(([i,j])=>!es(px+i,py+j,1)&&tipo[(py+j)*AN+px+i]==2)){const w=a<.15?4:3;r(px,py,w,2,'#c4b070');r(px,py,w-1,1,'#f8ecc0');r(px+1,py+2,w-1,1,'#b09c60')}}
});}
const suelo=repinta(V.suelo);
V.suelo=x3(suelo);

// protagonista y vecinos al mismo tamaño de punto que el decorado
const crece=o=>{if(o?.esc==.7)o.esc=1;else if(o&&typeof o=='object'&&!o.getContext)Object.values(o).forEach(crece)};


// ---------- Ruta 1 ----------
const R=V.ruta,viejo=R.suelo;let rutaSuelo;
R.suelo=m=>rutaSuelo||=(()=>{const c=repinta(viejo(m.map(f=>f.replace(/_/g,'.'))), /* sin el borde antiguo */['#b8e8b0'],['#f0e898','#d8d890','#d8d078','#f8f4c0']),g=c.getContext('2d'),r=(x,y,w,h,col)=>{g.fillStyle=col;g.fillRect(x,y,w,h)};
 // bordes que se saltan hacia abajo: la hierba cuelga sobre un escalón de tierra redondeado
 m.forEach((f,y)=>[...f].forEach((t,x)=>{if(t!='_')return;const izq=f[x-1]!='_',der=f[x+1]!='_';
  for(let i=0;i<32;i++){const X=x*32+i,Y=y*32-2,fin=Math.min(izq?i:99,der?31-i:99);if(fin<1)continue;
   const corta=fin<6?[0,5,3,2,1,1][fin]:0,cuelga=[1,2,3,4,3,2,1,0][X%8]>>1,alto=12+[0,1,2,2,2,2,1,0][X%8]-corta;
   r(X,Y+alto+3,1,3,'#60b088');r(X,Y+2,1,alto,'#d8ac74');r(X,Y+7,1,alto-5,'#b8804c');r(X,Y+alto-1,1,2,'#8c5632');r(X,Y+alto+1,1,2,'#3b2420');
   if(X%8==0&&fin>3){r(X,Y+6,1,alto-6,'#8c5632');r(X+1,Y+6,1,alto-8,'#e8c490')}
   r(X,Y,1,3+cuelga,'#78c8a0');r(X,Y,1,1,'#a4e4b4');r(X,Y+3+cuelga,1,1,'#3c8c68');
   if(fin<2){r(X,Y+2,1,alto,'#3b2420')}}}));
 return c})();
const brizna=(r,x,b,h)=>{for(const[dx,alto,inc]of[[-4,h-4,-3],[4,h-3,3],[0,h,0]])for(let i=0;i<alto;i++){const f=i/alto,an=f>.75?1:f>.45?3:5,px=x+dx+Math.round(inc*f*f)-(an>>1);
  r(px,b-i,an,1,f>.55?'#90d860':f>.2?'#48a050':'#2c7c48');if(an>1&&f>.2)r(px+an-1,b-i,1,1,'#2c7c48')}};
R.hierba=fino(32,36,r=>{for(const[x,y]of[[8,18],[24,18],[0,26],[16,26],[32,26],[8,34],[24,34]])brizna(r,x,y,12)},0,0);
R.delante=fino(32,14,r=>{for(const x of[0,16,32])brizna(r,x,13,10);for(const x of[8,24])brizna(r,x,13,9)},0,0);
// arbusto: matas de hojas como las copas de los árboles, de atrás a delante
R.arbusto=fino(34,30,r=>{const H=['#c8f088','#90d460','#54a44c','#2c7440','#184830'];
 for(const[cx,cy,q]of[[17,9,8],[9,14,7],[25,14,7],[11,21,7],[23,21,7],[17,17,8]])
  for(let y=-q;y<=q;y++)for(let x=-q;x<=q;x++){const d=Math.hypot(x,y)+((Math.atan2(y,x)*5+9|0)%2?.6:-.4);if(d>q||cy+y>26)continue;
   const u=x+y*1.5+((x*7+y*11+cx)%5==0?3:0);r(cx+x,cy+y,1,1,H[d>q-1.2&&u>0?4:u<-6?0:u<0?1:u<7?2:3])}},5,24);
// roca: tres caras (arriba clara, frente media, derecha en sombra) con grietas
R.rocas=fino(34,28,r=>{const O='#3c3448',p=[[12,21],[9,24],[7,26],[6,27],[5,28],[4,29],[3,29],[3,30],[2,30],[2,31],[2,31],[1,31],[1,32],[1,32],[1,32],[2,32],[2,31],[3,31],[4,30],[6,28]];
 p.forEach(([a,b],j)=>{const y=j+4;for(let x=a;x<b;x++){const arriba=y<12+Math.abs(x-15)/5,dcha=x>23-(y>17?2:0)+(y<10?-2:0);
  r(x,y,1,1,dcha?(y>19?'#5c5470':'#787090'):arriba?(x<14&&y<9?'#f4f0f8':'#d4cce0'):(y>19||x>19?'#948cac':'#aca4c0'));
  if(x==a&&!dcha)r(x,y,1,1,'#e4deee');if(j>17)r(x,y,1,1,'#5c5470')}});
 for(const[x,y,w,h]of[[12,13,1,4],[13,17,1,3],[24,11,1,5],[23,16,1,4],[7,17,3,1]])r(x,y,w,h,O);r(8,18,3,1,'#d4cce0');
 for(const[x,y]of[[10,8],[16,7],[18,15],[8,13]])r(x,y,2,1,'#f4f0f8')},3,30);
R.poste=cartel;
R.arbol=pino;
})();

/* Сцены 1200×760 для Can You Save the Day? и мелкие спрайты (флаг, микрофон, аквариум) */
var ITEMS=window.ITEMS||{};
const SKYF=(cl)=>`vec3 sky(vec3 d){float y=d.y;vec3 c=mix(vec3(.80,.92,1.02),vec3(.16,.42,.86),pow(clamp(y*2.6+.16,0.,1.),.75))*1.45;
 if(d.z<0.){vec2 u=d.xy/max(.2,-d.z);vec2 q=u*vec2(5.2,9.5)+vec2(${cl});float n=fb(vec3(q,1.))+.35*fb(vec3(q*2.7,4.))-.17;float k=smoothstep(.50,.72,n)*smoothstep(.02,.10,u.y);float s=fb(vec3(q+vec2(-.16,.30),1.))+.35*fb(vec3((q+vec2(-.1,.2))*2.7,4.))-.17;c=mix(c,mix(vec3(1.62,1.60,1.58),vec3(1.02,1.10,1.24),clamp((s-.46)*2.2,0.,1.)),k);}
 return d.y<.0?(d.z<-.9?vec3(1.02,1.16,1.34):vec3(.30,.36,.20)):c;}`;
const NAT=`
#define FUR
/* 1 трава 2 земля 3 камень 4 листва 5 ствол 6 вода 7 цветок 8 цветок */
float fur(int i){return i==1?.17:i==4?.17:i==9?.05:0.;}float furF(int i){return i==4?13.:i==9?10.:24.;}
vec3 comb(int i,vec3 p){return i==4?vec3(ns(p*5.)-.5,-.9,ns(p*5.+9.)-.5):vec3(ns(p*3.)-.5,0,ns(p*3.+20.)-.5)*1.7;}
float tree(vec3 p,float s,float k,out float tr){p/=s;tr=cap(p,vec3(0,-.2,0),vec3(.04,1.25,0),.13,.08);tr=min(tr,cap(p,vec3(.02,.85,0),vec3(.42,1.35,.1),.06,.03));float d=1e3;
 for(int j=0;j<7;j++){float a=float(j)*2.4+k,y=1.35+.16*float(j);float R1=.62-.055*float(j);vec3 c=vec3(cos(a)*R1*.85,y,sin(a)*R1*.85);d=smin(d,length(p-c)-(.47-.02*float(j)),.14);}d=smin(d,length(p-vec3(0,1.85,0))-.62,.1);d-=.16*(fb3(p*4.5+k)-.5);tr*=s*.9;return d*s*.75;}
float flo(vec3 p,vec3 c){p-=c;float a=atan(p.z,p.x),l=length(p.xz);return (length(vec2(max(l-.075-.025*cos(a*5.),0.),p.y-.10*l))-.018)*.6;}
vec3 grass(vec3 p){return mix(vec3(.085,.25,.022),vec3(.26,.45,.055),fb3(p*vec3(.9,.9,.9)))*(.85+.3*ns(p*6.));}
M base(int i,vec3 p,vec3 n){M m;m.ro=.85;m.f=.02;m.sss=0.;m.e=vec3(0);m.c=grass(p);if(i==1)m.sss=.15;
 if(i==2){float s=fb(p*vec3(1.5,5.,1.5));m.c=mix(vec3(.20,.105,.05),vec3(.40,.235,.125),s)*(.8+.4*ns(p*14.));float w=wo(p*3.2);m.c=mix(m.c,vec3(.36,.33,.30),smoothstep(.30,.24,w));}
 if(i==3){float s=fb(p*vec3(.9,2.6,.9));m.c=mix(vec3(.24,.22,.21),vec3(.52,.47,.42),s)*(.75+.5*fb3(p*9.));m.c=mix(m.c,vec3(.17,.24,.07),smoothstep(.55,.75,fb(p*1.7+4.))*.5);}
 if(i==4||i==9){m.c=mix(vec3(.045,.17,.018),vec3(.20,.40,.045),fb3(p*2.6));m.sss=.25;}if(i==5){m.c=vec3(.20,.12,.065)*(.6+.8*ns(p*vec3(14,3,14)));}
 if(i==6){m.c=vec3(.018,.12,.17);m.ro=.06;m.f=.035;}if(i==7)m.c=vec3(.92,.30,.50);if(i==8)m.c=vec3(.93,.92,.86);if(i==7||i==8)m.sss=.3;return m;}
`;
const FOG=(c,k)=>`void fog(vec3 p,float t,out float a,out vec3 c){a=1.-exp(-max(0.,t-17.)*${k});c=vec3(${c});}`;
const OUT={D:14,solid:1,tmax:90,bounces:3,sun:[-.55,.85,.55],sunr:.05,sunc:[4.1,3.75,3.1],exp:.68,sat:1.2,fog:1};
const HILLS=`float hill(vec2 q){float f=smoothstep(-9.,-34.,q.y);return f*(3.1*ns(vec3(q*.085,2.))+1.5*ns(vec3(q*.21,7.))-.2+HB)+.10*fb3(vec3(q*.9,3.))-.05;}`;
const CURT=(far)=>`float curt(vec3 p,float x0,float x1,float y0,float y1,float z,float f){float w=.15*sin(p.x*f+.7*sin(p.y*.7+p.x))+.05*sin(p.x*f*2.3+1.);float d=abs(p.z-z-w)-.03;vec2 e=vec2(abs(p.x-(x0+x1)*.5)-(x1-x0)*.5,abs(p.y-(y0+y1)*.5)-(y1-y0)*.5);return max(d,max(e.x,e.y))*.42;}
/* 1 доски 2 край сцены 3 занавес 4 бахрома 5 задник 6 пол зала 7 шар 8 плитка 9 лампочки */
vec2 theatre(vec3 p){vec2 r=vec2(bx(p-vec3(0,-.6,-3.6),vec3(5.3,.6,4.8),.03),1);r=U(r,vec2(bx(p-vec3(0,-.06,1.20),vec3(5.36,.07,.06),.03),2));r=U(r,vec2(p.y+1.,6));
 float x=abs(p.x);vec3 q=vec3(x,p.yz);float sw=.35*smoothstep(0.,4.5,p.y);r=U(r,vec2(curt(vec3(x+sw*.0,p.yz),4.35-sw,7.5,-.0,7.,.35,8.),3));
 float sc=4.62+.42*pow(abs(cos(p.x*1.31)),.8);r=U(r,vec2(curt(p,-8.,8.,sc,7.5,.75,9.),3));float ty=sc;r=U(r,vec2(max(abs(p.y-ty)-.07,abs(p.z-.80-.15*sin(p.x*9.+.7*sin(p.y*.7+p.x))-.05*sin(p.x*20.7+1.))-.05)*.4,4));
 ${far} return r;}
M tmat(int i,vec3 p,vec3 n){M m;m.ro=.8;m.f=.03;m.sss=0.;m.e=vec3(0);m.c=vec3(.5);
 if(i==1){float row=floor(p.x/.42+50.);vec3 h=vec3(row,1,2);m.c=wood(vec3(p.z*.8+h1(h)*20.,row*2.,p.x*1.2),vec3(.36,.17,.06),vec3(.62,.35,.15))*(.85+.3*h1(h+3.));m.c*=1.-.6*smoothstep(.198,.208,abs(fract(p.x/.42)-.5)*.42);m.ro=.28;m.f=.05;if(n.z>.5){float u=fract(p.x*.9);m.c=wood(p,vec3(.28,.12,.04),vec3(.46,.23,.09))*(1.-.5*smoothstep(.47,.49,abs(u-.5)));}}
 if(i==2||i==4){m.c=vec3(.86,.58,.18);m.ro=.3;m.f=.5;if(i==4)m.c*=.6+.6*abs(sin(p.x*60.));}
 if(i==3){m.c=vec3(.46,.018,.025)*(.8+.35*ns(p*vec3(40,6,40)));m.ro=.75;m.f=.04;}
 if(i==6){m.c=vec3(.20,.06,.06)*(.75+.5*ns(p*vec3(30,30,30)));if(abs(fract(p.x*.5)-.5)<.02)m.c*=1.;}return m;}`;
const TH={H:2.4,D:14,solid:1,tmax:40,bounces:4,frame:[-600,-562,1200,760],sunr:.16};
Object.assign(ITEMS,{
swim:{...OUT,H:2.0,frame:[-600,-600,1200,760],sky:SKYF("3.3,1.4"),glsl:NAT+`
#define HB -.3
${HILLS}
float xr(float z){return .33+1.6*sin(max(0.,-z-2.)*.075)-.0*z;}
float ter(vec2 q){float s=abs(q.x-xr(q.y))-3.42-.16*sin(q.y*1.7+q.x*.3)-.12*ns(vec3(q*1.8,1.))+.15;float b=smoothstep(-.28,.22,s);return mix(-1.3,hill(q),b);}
vec2 map(vec3 p){float h=ter(p.xz);float s=abs(p.x-xr(p.z))-3.42-.16*sin(p.z*1.7+p.x*.3)-.12*ns(vec3(p.xz*1.8,1.))+.15;vec2 r=vec2((p.y-h)*.34,s>.10?1.:2.);
 float w=p.y+.36;if(w<.25)w+=.022*sin(p.x*2.3+p.z*3.1+2.*ns(p*1.3))+.030*(fb3(vec3(p.x*1.6,1.,p.z*3.4))-.5);r=U(r,vec2(w*.9,6));
 float t1,t;if(p.x>3.){t=tree(p-vec3(5.5,0,-2.6),1.35,1.,t1);r=U(r,vec2(t,4));r=U(r,vec2(t1,5));}else if(p.x<-3.){t=tree(p-vec3(-6.5,0,-4.2),1.5,3.,t1);r=U(r,vec2(t,4));r=U(r,vec2(t1,5));}
 if(p.z<-12.&&p.z>-32.){vec3 q=p;float id=floor(q.x/3.4);q.x=mod(q.x,3.4)-1.7;float z0=-20.+6.*h1(vec3(id,2,3));vec3 c=vec3(.5*h1(vec3(id,5,1)),hill(vec2(id*3.4+1.7,z0)),z0);if(abs(id*3.4+1.7-xr(z0))>5.){t=tree(q-c,1.25,id,t1);r=U(r,vec2(t*.7,9));r=U(r,vec2(t1*.7,5));}else r.x=min(r.x,1.2);}else if(p.z>-12.)r.x=min(r.x,p.z+12.4);
 float st=1e3;for(int j=0;j<5;j++){float k=float(j);st=min(st,ell(p-vec3(-3.05+.22*sin(k*3.)-.10*k,-.38,1.2-k*1.25),vec3(.30+.1*sin(k*5.),.20,.24)));st=min(st,ell(p-vec3(3.70+.2*sin(k*4.),-.38,.9-k*1.4),vec3(.26+.08*sin(k*3.),.19,.22)));}r=U(r,vec2((st+.05*fb3(p*6.)-.02)*.8,3));
 r=U(r,vec2(min(flo(p,vec3(-5.3,.22,.6)),min(flo(p,vec3(-4.9,.20,1.2)),flo(p,vec3(5.6,.22,1.1)))),7));r=U(r,vec2(min(flo(p,vec3(-5.0,.21,.3)),min(flo(p,vec3(-5.7,.22,1.3)),flo(p,vec3(4.5,.2,1.4)))),8));return r;}
M mat(int i,vec3 p,vec3 n){return base(i,p,n);}`+FOG("1.02,1.16,1.34",".0135")},

jump:{...OUT,H:3.3,frame:[-600,-600,1200,760],sky:SKYF("8.1,2.2"),glsl:NAT+`
#define HB .3
${HILLS}
vec2 map(vec3 p){vec2 r=vec2((p.y-hill(p.xz))*.55,1);vec3 q=p-vec3(6.42,.1,-2.1);float st=.20*fb3(vec3(p.x*.8,p.y*2.4,p.z*.8))+.42*fb(p*vec3(1.1,.7,1.1)+2.);float ck=.07*smoothstep(.10,.0,abs(fract(p.y*.75+.25*ns(p*.9))-.5)-.0);float d=bx(q,vec3(5.1,2.36,2.75),.20)-st+.28+ck;r=U(r,vec2(d*.5,3));
 float g=bx(p-vec3(6.42,2.38,-2.1),vec3(5.08+.10*ns(p*3.),.09+.10*ns(vec3(p.xz*3.,1.)),2.72+.14*ns(p*2.5)),.07);r=U(r,vec2(g*.6,1));
 float t1,t;if(p.x<-3.){t=tree(p-vec3(-5.5,0,-2.6),1.55,2.,t1);r=U(r,vec2(t,4));r=U(r,vec2(t1,5));}
 if(p.z<-12.&&p.z>-32.&&p.x<4.){vec3 w=p;float id=floor(w.x/3.2);w.x=mod(w.x,3.2)-1.6;float z0=-20.+6.*h1(vec3(id,2,3));t=tree(w-vec3(.5*h1(vec3(id,5,1)),hill(vec2(id*3.2+1.6,z0)),z0),1.3,id,t1);r=U(r,vec2(t*.7,9));r=U(r,vec2(t1*.7,5));}else if(p.z>-12.)r.x=min(r.x,p.z+12.4);else if(p.x>=4.&&p.z>-32.)r.x=min(r.x,p.x-3.7);
 float s=min(ell(p-vec3(1.05,.10,.35),vec3(.34,.25,.28)),min(ell(p-vec3(.55,.05,.75),vec3(.18,.13,.16)),ell(p-vec3(1.6,.12,.9),vec3(.42,.28,.3))));r=U(r,vec2((s+.08*fb3(p*5.)-.03)*.75,3));
 r=U(r,vec2(min(flo(p,vec3(-2.4,.22,.5)),min(flo(p,vec3(-4.9,.22,1.3)),flo(p,vec3(-.9,.22,1.5)))),7));r=U(r,vec2(min(flo(p,vec3(-2.0,.21,.9)),min(flo(p,vec3(-5.4,.22,.7)),flo(p,vec3(-1.3,.22,1.2)))),8));return r;}
M mat(int i,vec3 p,vec3 n){return base(i,p,n);}`+FOG("1.02,1.16,1.34",".0135")},

fly:{...OUT,H:3.4,frame:[-600,-600,1200,760],sky:SKYF("1.2,5.2"),glsl:NAT+`
float rk(vec3 p){return .30*fb3(vec3(p.x*.8,p.y*2.2,p.z*.8))+.55*fb(p*vec3(1.1,.55,1.1)+2.)+.07*smoothstep(.10,.0,abs(fract(p.y*.62+.3*ns(p*.9))-.5));}
vec2 map(vec3 p){vec2 r=vec2(1e3,0);float st=rk(p);
 vec3 q=p-vec3(-6.0,-4.9,-1.9);float d=bx(q,vec3(3.35,4.66,2.6),.22)-st+.38;q=p-vec3(5.6,-2.6,-1.9);float tp=.10*max(0.,2.4-p.y)*.5;d=min(d,bx(q,vec3(4.35-tp,4.90,2.6),.22)-st+.38);r=U(r,vec2(d*.5,3));
 float g=bx(p-vec3(-6.0,-.10,-1.9),vec3(3.30+.12*ns(p*3.),.09+.10*ns(vec3(p.xz*3.,1.)),2.55+.14*ns(p*2.5)),.07);g=min(g,bx(p-vec3(5.6,2.42,-1.9),vec3(4.30+.12*ns(p*3.),.09+.10*ns(vec3(p.xz*3.,2.)),2.55+.14*ns(p*2.5)),.07));r=U(r,vec2(g*.6,1));
 float t1,t;if(p.x>2.){t=tree(p-vec3(5.7,2.45,-2.3),.95,1.,t1);r=U(r,vec2(t,4));r=U(r,vec2(t1,5));}
 if(p.z<-14.){float h=-3.4+smoothstep(-14.,-27.,p.z)*(8.5*pow(ns(vec3(p.xz*.115,4.)),1.6)+2.*ns(vec3(p.xz*.33,1.))+.5*fb(vec3(p.xz*1.1,3.)));r=U(r,vec2((p.y-h)*.42,p.y>-.4?3.:9.));}else r.x=min(r.x,max(.4,(p.z+14.)*.9+.4));
 r=U(r,vec2(min(flo(p,vec3(-5.4,.17,.3)),flo(p,vec3(-3.2,.17,.35))),7));r=U(r,vec2(flo(p,vec3(-5.0,.16,.45)),8));return r;}
M mat(int i,vec3 p,vec3 n){return base(i,p,n);}
void fog(vec3 p,float t,out float a,out vec3 c){a=1.-exp(-max(0.,t-17.)*.020);a=max(a,smoothstep(-.6,-3.6,p.y+.8*(fb3(p*.7)-.5))*.97);c=vec3(1.10,1.30,1.50);}`},

run:{...OUT,H:2.6,frame:[-600,-650,1200,760],sky:SKYF("5.5,3.1"),glsl:NAT+`
#define HB -.1
${HILLS}
vec2 map(vec3 p){bool tr=p.z>-4.6&&p.z<2.85;vec2 r=vec2((p.y-(p.z<-8.?hill(p.xz):0.)+(tr?.0:.05))*.6,tr?10.:1.);if(!tr&&p.y<.4)r=U(r,vec2(max(.02,min(abs(p.z+4.6),abs(p.z-2.85))),10));
 float cb=min(bx(p-vec3(0,.02,-4.66),vec3(40,.11,.07),.02),bx(p-vec3(0,.02,2.92),vec3(40,.11,.07),.02));r=U(r,vec2(cb,11));
 float po=min(cap(p,vec3(3.75,0,-4.9),vec3(3.75,3.55,-4.9),.075,.075),cap(p,vec3(6.75,0,-4.9),vec3(6.75,3.55,-4.9),.075,.075));r=U(r,vec2(po,11));
 r=U(r,vec2(bx(p-vec3(5.25,3.05,-4.9-.03*sin(p.x*5.)),vec3(1.46,.46,.03),.02)*.9,12));
 float t1,t;if(p.z<-6.&&p.z>-13.){vec3 w=p;float id=floor(w.x/3.);w.x=mod(w.x,3.)-1.5;float z0=-9.+1.6*h1(vec3(id,2,3));t=tree(w-vec3(.5*h1(vec3(id,5,1))-.2,0.,z0),1.10+.35*h1(vec3(id,8,1)),id,t1);r=U(r,vec2(t*.7,4));r=U(r,vec2(t1*.7,5));}else if(p.z>-6.)r.x=min(r.x,p.z+6.3);
 vec3 w=p-vec3(0,.25,-6.4);float hd=bx(w,vec3(40,.48,.40),.16)-.10*fb3(p*3.);r=U(r,vec2(hd*.7,4));return r;}
M mat(int i,vec3 p,vec3 n){if(i<10)return base(i,p,n);M m;m.ro=.8;m.f=.03;m.sss=0.;m.e=vec3(0);
 if(i==10){m.c=vec3(.56,.135,.065)*(.72+.5*ns(p*vec3(34,1,34)))*(.9+.2*fb3(p*1.2));float l=abs(fract((p.z+4.6)/1.863+.5)-.5)*1.863;if(l<.040&&p.z>-4.4&&p.z<2.7)m.c=vec3(.85);float x=p.x-4.0;if(x>-.02&&x<.9){vec2 c=floor(vec2(x/.30,(p.z+4.6)/.31));m.c=mod(c.x+c.y,2.)<.5?vec3(.03):vec3(.86);}}
 if(i==11)m.c=vec3(.85);if(i==12){m.c=vec3(.70,.035,.03)*(.9+.15*ns(p*40.));m.ro=.6;}return m;}`+FOG("1.02,1.16,1.34",".012")},

sing:{...TH,sun:[-.30,.75,.85],sunc:[2.9,2.6,2.1],sky:"vec3 sky(vec3 d){return mix(vec3(.50,.36,.26),vec3(1.05,.92,.76),smoothstep(-.3,.8,d.y+.3*d.z));}",exp:.62,glsl:CURT(`r=U(r,vec2(curt(p,-7.,7.,-.0,8.,-3.3,5.2),5));`)+`
vec2 map(vec3 p){return theatre(p);}M mat(int i,vec3 p,vec3 n){M m=tmat(i,p,n);if(i==5){m.c=mix(vec3(.80,.58,.30),vec3(.90,.72,.45),ns(p*vec3(20,3,20)));}return m;}`},

dance:{...TH,sun:[-.30,.75,.85],sunc:[1.15,.95,1.45],sky:"vec3 sky(vec3 d){return mix(vec3(.22,.14,.36),vec3(.62,.50,.95),smoothstep(-.3,.8,d.y+.3*d.z));}",exp:.80,sat:1.2,glsl:CURT(`r=U(r,vec2(curt(p,-7.,7.,-.0,8.,-3.3,5.2),5));
 vec3 b=p-vec3(0,3.92,-.6);float bd=length(b)-.56;r=U(r,vec2(bd,7));r=U(r,vec2(cap(b,vec3(0,.5,0),vec3(0,3.,0),.018,.018),2));
 vec2 g=p.xz-vec2(0,-.78);if(abs(g.x)<3.02&&abs(g.y)<1.52){vec2 c=abs(fract(g+.5+vec2(.5,.5))-.5);r=U(r,vec2(bx(vec3(fract(g.x)-.5,p.y-.005,fract(g.y+.5)-.5),vec3(.475,.03,.475),.015),8));}
 vec3 L9=p-vec3(0,0,-2.9);vec2 id=floor(L9.xy/vec2(.9,.75));vec3 u=vec3(mod(L9.x,.9)-.45+.25*(h1(vec3(id,1))-.5),mod(L9.y,.75)-.375+.25*(h1(vec3(id,2))-.5),L9.z);if(p.y>.4)r=U(r,vec2(min(length(u)-.035,1e3)*.7,9));`)+`
vec2 map(vec3 p){return theatre(p);}M mat(int i,vec3 p,vec3 n){M m=tmat(i,p,n);if(i==5)m.c=vec3(.10,.055,.26)*(.8+.4*ns(p*vec3(20,3,20)));
 if(i==7){vec3 b=normalize(p-vec3(0,3.92,-.6));float la=asin(b.y)/(PI/16.),lo=atan(b.x,b.z)/(PI/16.)*max(.2,cos(asin(b.y)));vec2 f=abs(fract(vec2(la,lo))-.5);m.c=vec3(.90,.90,1.);m.f=.85;m.ro=.12;vec3 h=h3(vec3(floor(la),floor(lo),3.));m.e=pow(h.x,7.)*vec3(2.4,2.2,2.8);if(max(f.x,f.y)>.44){m.c=vec3(.12);m.f=.1;m.e=vec3(0);}}
 if(i==8){vec2 g=floor(vec2(p.x,p.z+.78+.5));float k=mod(g.x+g.y*2.+12.,4.);vec3 c=k<1.?vec3(1.,.16,.46):k<2.?vec3(1.,.66,.08):k<3.?vec3(.10,.62,1.):vec3(.35,.90,.30);vec2 f=abs(fract(vec2(p.x,p.z+1.28))-.5);m.c=c*.5;m.e=c*(1.25-1.5*dot(f,f));m.ro=.1;m.f=.06;}
 if(i==9){vec3 h=h3(floor(vec3(p.xy/vec2(.9,.75),1.)));m.e=mix(vec3(5.,4.,2.),vec3(5.,2.2,3.6),step(.5,h.x));}return m;}`},

flag:{H:1.5,D:11,frame:[-20,-165,130,180],bounces:3,shadow:0,glsl:`
float star(vec2 p,float r){float a=atan(p.x,p.y),k=2.*PI/5.;a=abs(mod(a+k*.5,k)-k*.5);vec2 q=length(p)*vec2(sin(a),cos(a));vec2 A=vec2(0,r),B=vec2(sin(k*.5),cos(k*.5))*r*.45;vec2 e=B-A,w=q-A;return (w.x*e.y-w.y*e.x)/length(e)*-1.;}
float wv(vec3 p){return .085*sin(p.x*6.2-.6+p.y*.8)*smoothstep(0.,.35,p.x);}
vec2 map(vec3 p){vec2 r=vec2(cap(p,vec3(0,-.02,0),vec3(0,1.52,0),.038,.034),1);r=U(r,vec2(length(p-vec3(0,1.57,0))-.058,3));vec3 q=p-vec3(.52,1.17+.02*sin(p.x*6.),wv(p));r=U(r,vec2(bx(q,vec3(.50,.31,.012),.01)*.6,2));return r;}
M mat(int i,vec3 p,vec3 n){M m;m.ro=.7;m.f=.03;m.sss=0.;m.e=vec3(0);m.c=wood(p.yxz,vec3(.30,.14,.05),vec3(.55,.30,.12));if(i==2){m.c=vec3(.035,.22,.62)*(.85+.25*ns(p*vec3(60,60,10)));vec2 u=p.xy-vec2(.52,1.17+.02*sin(p.x*6.));if(star(u,.21)<0.)m.c=vec3(.95,.68,.14);m.sss=.15;}if(i==3){m.c=vec3(.95,.65,.2);m.f=.6;m.ro=.2;}return m;}`},

mic:{H:2.4,D:14,frame:[-60,-190,110,215],bounces:3,shadow:1,glsl:`
vec2 map(vec3 p){vec2 r=vec2(cyl(p-vec3(0,.035,0),.035,.34,.025),1);r=U(r,vec2(cap(p,vec3(0,.05,0),vec3(0,1.30,0),.030,.024),2));r=U(r,vec2(cap(p,vec3(0,1.30,0),vec3(-.12,1.40,.05),.036,.036),1));
 vec3 A=vec3(.02,1.32,.03),B=vec3(-.30,1.52,.14);r=U(r,vec2(cap(p,A,B,.045,.065),1));vec3 C=vec3(-.38,1.57,.17);float d=length(p-C)-.135;vec3 q=(p-C)*34.;d+=.010*(abs(sin(q.x+q.y))*abs(sin(q.y-q.x+q.z)));r=U(r,vec2(d*.7,3));vec3 ax=normalize(B-A);r=U(r,vec2(max(length(cross(p-C,ax))-.146,abs(dot(p-C,ax))-.018),2));return r;}
M mat(int i,vec3 p,vec3 n){M m;m.ro=.3;m.f=.05;m.sss=0.;m.e=vec3(0);m.c=vec3(.02,.021,.026);if(i==2){m.c=vec3(.72,.74,.78);m.f=.75;m.ro=.18;}if(i==3){m.c=vec3(.50,.52,.56);m.f=.6;m.ro=.32;}return m;}`},

bowl:{H:1.5,D:11,frame:[-140,-250,280,262],glass:1,glsl:`
vec2 map(vec3 p){vec3 q=p-vec3(0,.74,0);float d=length(q*vec3(1.,1.06,1.))-.82;d=max(d,p.y-1.34);d=smax(d,.03-p.y,.08);vec2 r=vec2(d*.9,1);r=U(r,vec2(length(vec2(length(p.xz)-.565,p.y-1.355))-.032,2));return r;}
M mat(int i,vec3 p,vec3 n){M m;m.c=vec3(1);m.ro=.1;m.f=.04;m.sss=0.;m.e=vec3(0);return m;}`}
});

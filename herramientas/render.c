// Imagenes del sitio: un mismo despacho, renderizado con path tracing.
// clang -O3 -ffast-math -o /tmp/render herramientas/render.c && /tmp/render <escena> <ancho> <alto> <muestras> salida.ppm
#include <math.h>
#include <pthread.h>
#include <stdio.h>
#include <stdlib.h>
#include <unistd.h>
typedef struct{float x,y,z;}V;
static V v(float x,float y,float z){V r={x,y,z};return r;}
static V ad(V a,V b){return v(a.x+b.x,a.y+b.y,a.z+b.z);} static V sb(V a,V b){return v(a.x-b.x,a.y-b.y,a.z-b.z);}
static V ml(V a,float k){return v(a.x*k,a.y*k,a.z*k);} static V mv(V a,V b){return v(a.x*b.x,a.y*b.y,a.z*b.z);}
static float dt(V a,V b){return a.x*b.x+a.y*b.y+a.z*b.z;} static V nr(V a){return ml(a,1/sqrtf(dt(a,a)));}
static V cr(V a,V b){return v(a.y*b.z-a.z*b.y,a.z*b.x-a.x*b.z,a.x*b.y-a.y*b.x);}
enum{MATE,MADERA,PISO,PARED};
typedef struct{V c,h,col;float cy,sy,cp,sp;int m,cil;float rad;}Caja;
static Caja cj[400];static int nc;
static Caja*caja(float x,float y,float z,float w,float h,float d,V col,int m){Caja*b=&cj[nc++];b->c=v(x,y,z);b->h=v(w/2,h/2,d/2);b->col=col;b->m=m;b->cy=1;b->sy=0;b->cp=1;b->sp=0;b->cil=0;b->rad=sqrtf(w*w+h*h+d*d)/2;return b;}
static void giro(Caja*b,float yaw,float pit){b->cy=cosf(yaw);b->sy=sinf(yaw);b->cp=cosf(pit);b->sp=sinf(pit);}
static V loc(const Caja*b,V p){V q=v(b->cy*p.x-b->sy*p.z,p.y,b->sy*p.x+b->cy*p.z);return v(q.x,b->cp*q.y+b->sp*q.z,-b->sp*q.y+b->cp*q.z);}
static V mun(const Caja*b,V p){V q=v(p.x,b->cp*p.y-b->sp*p.z,b->sp*p.y+b->cp*p.z);return v(b->cy*q.x+b->sy*q.z,q.y,-b->sy*q.x+b->cy*q.z);}
static int choca(V o,V d,float mx,float*tt,int*id,V*n){float best=mx;int hit=-1;V bn=v(0,0,0);
 for(int i=0;i<nc;i++){const Caja*b=&cj[i];V oc=sb(b->c,o);float pr=dt(oc,d),q=dt(oc,oc)-pr*pr;if(q>b->rad*b->rad||pr+b->rad<0||pr-b->rad>best)continue;
  V lo=loc(b,sb(o,b->c)),ld=loc(b,d);float a[3]={lo.x,lo.y,lo.z},e[3]={ld.x,ld.y,ld.z},h[3]={b->h.x,b->h.y,b->h.z};float t0=-1e9,t1=1e9;int ax=0,ax1=0,ok=1;
  for(int k=0;k<3;k++){float dd=fabsf(e[k])<1e-7f?1e-7f:e[k];float p=(-h[k]-a[k])/dd,r=(h[k]-a[k])/dd;if(p>r){float s=p;p=r;r=s;}if(p>t0){t0=p;ax=k;}if(r<t1){t1=r;ax1=k;}if(t0>t1){ok=0;break;}}
  if(!ok)continue;float t=t0;int k=ax;if(t<1e-4f){t=t1;k=ax1;}if(t<1e-4f||t>=best)continue;
  if(!n)return 1;best=t;hit=i;float s=(a[k]+e[k]*t)>0?1:-1;bn=mun(b,v(k==0?s:0,k==1?s:0,k==2?s:0));}
 if(hit<0)return 0;*tt=best;*id=hit;*n=bn;return 1;}
static float hs(int x,int y,int z){unsigned h=x*374761393u+y*668265263u+z*2147483647u;h=(h^(h>>13))*1274126177u;return((h^(h>>16))&0xffff)/65535.f;}
static float ns(V p){int x=floorf(p.x),y=floorf(p.y),z=floorf(p.z);float a=p.x-x,b=p.y-y,c=p.z-z,r=0;a=a*a*(3-2*a);b=b*b*(3-2*b);c=c*c*(3-2*c);
 for(int i=0;i<8;i++)r+=hs(x+(i&1),y+((i>>1)&1),z+(i>>2))*((i&1)?a:1-a)*(((i>>1)&1)?b:1-b)*((i>>2)?c:1-c);return r;}
typedef struct{unsigned long long s;}R;static float rn(R*r){r->s^=r->s<<13;r->s^=r->s>>7;r->s^=r->s<<17;return(r->s>>40)/16777216.f;}
static V sol,solc,cie,po,pu,pw,pn,ojo,mira;static float fov=50,apert=0,expo=1;static int W,H,N,esc;static float*img;static int fila;static pthread_mutex_t mx=PTHREAD_MUTEX_INITIALIZER;
static V cosen(V n,R*r){float a=6.2831853f*rn(r),q=rn(r),s=sqrtf(q);V t=fabsf(n.x)>.5f?v(0,1,0):v(1,0,0);V u=nr(cr(t,n)),w=cr(n,u);return nr(ad(ad(ml(u,cosf(a)*s),ml(w,sinf(a)*s)),ml(n,sqrtf(1-q))));}
static V rad(V o,V d,R*r){V L=v(0,0,0),T=v(1,1,1);int esp=1;
 for(int k=0;k<7;k++){float t;int id;V n;if(!choca(o,d,1e8f,&t,&id,&n)){if(esp)L=ad(L,mv(T,ml(cie,1.6f)));break;}
  Caja*b=&cj[id];V p=ad(o,ml(d,t));if(dt(n,d)>0)n=ml(n,-1);V c=b->col;float g=0,ru=.1f;
  if(b->m==PARED)c=ml(c,.94f+.07f*ns(ml(p,2.2f))+.03f*ns(ml(p,60)));
  if(b->m==MADERA){V q=loc(b,sb(p,b->c));int l=b->h.x>=b->h.z;V s=l?v(q.x*2,q.y*30,q.z*34):v(q.x*34,q.y*30,q.z*2);c=ml(c,.68f+.42f*ns(s)+.16f*ns(ml(s,3)));g=.045f;ru=.16f;}
  if(b->m==PISO){int l=floorf(p.x/.16f);float zz=p.z+hs(l,3,1)*2;int m=floorf(zz/1.5f);c=ml(c,.72f+.3f*hs(l,m,7)+.28f*ns(v(p.x*55,l,p.z*3)));float fx=p.x/.16f-l;if(fx<.018f||zz/1.5f-m<.002f)c=ml(c,.35f);g=.05f;ru=.12f;}
  o=ad(p,ml(n,2e-4f));
  if(g>0){float f=g+(1-g)*powf(1-fabsf(dt(n,d)),5)*.6f;if(rn(r)<f){V m=sb(d,ml(n,2*dt(n,d)));d=nr(ad(m,ml(cosen(n,r),ru)));esp=1;continue;}}
  T=mv(T,c);
  V sd=nr(ad(sol,ml(v(rn(r)-.5f,rn(r)-.5f,rn(r)-.5f),.022f)));float cs=dt(n,sd);if(cs>0&&!choca(o,sd,1e8f,0,0,0))L=ad(L,mv(T,ml(solc,cs)));
  V q=ad(po,ad(ml(pu,rn(r)),ml(pw,rn(r))));V w=sb(q,o);float d2=dt(w,w);w=ml(w,1/sqrtf(d2));float c1=dt(n,w),c2=dt(pn,w);
  if(c1>0&&c2>0&&!choca(o,w,sqrtf(d2),0,0,0)){V x=cr(pu,pw);float A=sqrtf(dt(x,x));float k2=c1*c2*A/(3.14159f*d2);if(k2>6)k2=6;L=ad(L,mv(T,ml(cie,k2)));}
  esp=0;if(k>2){float s=fmaxf(T.x,fmaxf(T.y,T.z));if(rn(r)>s)break;T=ml(T,1/s);}
  d=cosen(n,r);}
 return L;}
static void*hilo(void*a){for(;;){pthread_mutex_lock(&mx);int y=fila++;pthread_mutex_unlock(&mx);if(y>=H)return 0;R r={(unsigned long long)(y+1)*0x9E3779B97F4A7C15ull};for(int i=0;i<9;i++)rn(&r);
 V f=sb(mira,ojo);float df=sqrtf(dt(f,f));f=nr(f);V x=nr(cr(v(0,1,0),f)),u=cr(f,x);float k=tanf(fov*.00872665f);
 for(int i=0;i<W;i++){V s=v(0,0,0);for(int j=0;j<N;j++){float px=(2*(i+rn(&r))/W-1)*k,py=(1-2*(y+rn(&r))/H)*k*H/W;V d=ad(f,ad(ml(x,px),ml(u,py)));V foco=ad(ojo,ml(d,df));float an=6.2831853f*rn(&r),ra=apert*sqrtf(rn(&r));V o=ad(ojo,ad(ml(x,cosf(an)*ra),ml(u,sinf(an)*ra)));V c=rad(o,nr(sb(foco,o)),&r);float m=fmaxf(c.x,fmaxf(c.y,c.z));if(m>9)c=ml(c,9/m);s=ad(s,c);}
  float*q=img+3*(y*W+i);q[0]=s.x/N;q[1]=s.y/N;q[2]=s.z/N;}}}
static V AZUL,NOGAL,PARE,PAPEL,PIZ;
static void silla(float x,float z,float a){float c=cosf(a),s=sinf(a);
#define P(dx,dz) x+c*(dx)+s*(dz),z-s*(dx)+c*(dz)
 float q[4][2]={{-.2,-.2},{.2,-.2},{-.2,.2},{.2,.2}};
 for(int i=0;i<4;i++){float e[2]={P(q[i][0],q[i][1])};giro(caja(e[0],.21,e[1],.032,.42,.032,NOGAL,MADERA),a,0);}
 giro(caja(x,.425,z,.47,.035,.47,NOGAL,MADERA),a,0);
 giro(caja(x,.47,z,.455,.055,.455,AZUL,MATE),a,0);
 {float e[2]={P(0,-.235)};giro(caja(e[0],.74,e[1],.45,.36,.05,AZUL,MATE),a,-.13);}
 for(int k=-1;k<2;k+=2){float e[2]={P(k*.21,-.225)};giro(caja(e[0],.62,e[1],.03,.66,.03,NOGAL,MADERA),a,-.13);}}
static void mesa(float x,float z,float w,float d){caja(x,.735,z,w,.035,d,NOGAL,MADERA);caja(x,.69,z,w-.16,.06,d-.16,ml(NOGAL,.8),MADERA);for(int i=0;i<4;i++)caja(x+((i&1)?1:-1)*(w/2-.09),.35,z+((i&2)?1:-1)*(d/2-.09),.05,.7,.05,NOGAL,MADERA);}
static void hojas(float x,float z,int n,float a,float w,float d,V c){for(int i=0;i<n;i++)giro(caja(x+.006*(hs(i,1,2)-.5),.7535+.0022*i,z+.006*(hs(i,4,2)-.5),w,.0019,d,ml(c,.94+.06*hs(i,2,2)),MATE),a+.05*(hs(i,9,9)-.5),0);}
int main(int c,char**a){esc=atoi(a[1]);W=atoi(a[2]);H=atoi(a[3]);N=atoi(a[4]);
 AZUL=v(.02,.05,.108);NOGAL=v(.17,.105,.066);PARE=v(.66,.67,.68);PAPEL=v(.86,.85,.82);PIZ=v(.09,.1,.12);
 V pis=v(.2,.145,.105);
 caja(4.5,-.05,1.5,13,.1,13,pis,PISO);caja(4.5,3.45,1.5,13,.1,13,PARE,PARED);caja(9.05,1.7,1.5,.1,3.6,13,PARE,PARED);caja(4.5,1.7,-4,13,3.6,.1,PARE,PARED);
 int puerta=esc==2;
 if(!puerta){float z0=.7,z1=2.9,y0=.75,y1=3.1;
  caja(-.1,1.7,(z0-4)/2,.2,3.6,z0+4,PARE,PARED);caja(-.1,1.7,(z1+7)/2,.2,3.6,7-z1,PARE,PARED);caja(-.1,y0/2,1.8,.2,y0,z1-z0,PARE,PARED);caja(-.1,(y1+3.5)/2,1.8,.2,3.5-y1,z1-z0,PARE,PARED);
  for(int i=0;i<=3;i++)caja(-.1,1.92,z0+(z1-z0)*i/3,.06,y1-y0,.05,PIZ,MATE);caja(-.1,2.45,1.8,.05,.04,z1-z0,PIZ,MATE);caja(.03,y0-.02,1.8,.3,.04,z1-z0+.1,PARE,MATE);
  caja(4.5,1.7,6.05,13,3.6,.1,PARE,PARED);caja(4.5,.07,5.985,13,.14,.03,ml(PARE,1.1),MATE);
  po=v(-.22,y0,z0);pu=v(0,y1-y0,0);pw=v(0,0,z1-z0);pn=v(-1,0,0);sol=nr(v(-1,.13,-.8));
 }else{float x0=4.6,x1=5.55,y1=2.25;
  caja(-.1,1.7,1.5,.2,3.6,13,PARE,PARED);caja((x0-2)/2,1.7,6.05,x0+2,3.6,.14,PARE,PARED);caja((x1+11)/2,1.7,6.05,11-x1,3.6,.14,PARE,PARED);caja((x0+x1)/2,(y1+3.5)/2,6.05,x1-x0,3.5-y1,.14,PARE,PARED);
  caja(x0-.04,y1/2,5.97,.09,y1+.09,.04,ml(PARE,1.15),MATE);caja(x1+.04,y1/2,5.97,.09,y1+.09,.04,ml(PARE,1.15),MATE);caja((x0+x1)/2,y1+.045,5.97,x1-x0+.17,.09,.04,ml(PARE,1.15),MATE);
  float an=1.0,w=x1-x0-.02;giro(caja(x1-cosf(an)*w/2,y1/2,5.96-sinf(an)*w/2,w,y1-.02,.045,AZUL,MATE),-an,0);
  po=v(x0,0,6.15);pu=v(x1-x0,0,0);pw=v(0,y1,0);pn=v(0,0,1);sol=nr(v(.22,.42,1));}
 solc=v(3.7,3.2,2.65);cie=v(2.3,2.6,3.0);if(esc==4||esc==6){sol=nr(v(-1,.42,-.8));solc=ml(solc,1.5f);}if(puerta){solc=ml(solc,1.6f);cie=ml(cie,1.5f);}
 switch(esc){
 case 0:mesa(5.75,4.5,1.25,.85);silla(4.7,4.5,1.45);silla(6.85,4.5,-1.7);hojas(5.6,4.45,9,1.4,.21,.297,PAPEL);ojo=v(4.35,1.42,-1.6);mira=v(4.35,1.42,4.5);fov=51;break;
 case 1:mesa(3.0,3.9,1.9,.9);silla(2.5,4.75,3.05);silla(3.5,3.0,.12);silla(3.45,4.8,3.3);hojas(2.7,3.9,14,.2,.21,.297,PAPEL);ojo=v(8.3,1.5,1.6);mira=v(2.2,1.15,3.7);fov=52;expo=1.05;break;
 case 2:ojo=v(3.9,1.5,.6);mira=v(4.7,.95,6);fov=48;expo=1.25;break;
 case 3:silla(5.15,5.2,2.75);ojo=v(4.4,1.12,1.7);mira=v(5.0,.93,5.2);fov=40;break;
 case 4:mesa(3.8,4.3,1.6,.95);giro(caja(3.82,.758,4.2,.235,.006,.125,v(.8,.77,.7),MATE),.35,0);giro(caja(3.82,.7618,4.2,.09,.0008,.035,PAPEL,MATE),.35,0);hojas(4.18,4.42,5,-.2,.21,.297,PAPEL);ojo=v(3.45,1.3,3.25);mira=v(3.88,.76,4.27);fov=42;apert=.012;break;
 case 5:silla(4.6,5.0,2.72);silla(5.5,5.0,3.45);ojo=v(4.6,1.15,1.35);mira=v(5.02,.86,5);fov=39;break;
 case 6:mesa(3.8,4.3,1.6,.95);hojas(3.5,4.35,26,.12,.21,.297,PAPEL);giro(caja(3.5,.815,4.35,.235,.004,.32,AZUL,MATE),.16,0);giro(caja(3.5,.7535,4.35,.24,.002,.325,AZUL,MATE),.1,0);hojas(4.02,4.25,4,-.25,.21,.297,PAPEL);ojo=v(3.25,1.36,3.1);mira=v(3.78,.77,4.3);fov=44;apert=.01;break;
 case 7:mesa(4.7,3.6,1.15,3.9);for(int i=0;i<4;i++){silla(3.85,2.2+i*.95,1.571);silla(5.55,2.2+i*.95,-1.571);}hojas(4.55,2.6,8,.1,.21,.297,PAPEL);hojas(4.9,4.4,6,-.1,.21,.297,PAPEL);ojo=v(6.9,1.75,-.9);mira=v(4.55,.85,3.8);fov=52;break;}
 img=malloc(12L*W*H);pthread_t th[32];int n=sysconf(_SC_NPROCESSORS_ONLN);if(n>32)n=32;for(int i=0;i<n;i++)pthread_create(&th[i],0,hilo,0);for(int i=0;i<n;i++)pthread_join(th[i],0);
 FILE*f=fopen(a[5],"wb");fprintf(f,"P6 %d %d 255\n",W,H);R r={88172645463325252ull};
 for(int i=0;i<W*H;i++){float g=0;for(int k=0;k<3;k++){float x=img[3*i+k]*expo*.62f;x=(x*(2.51f*x+.03f))/(x*(2.43f*x+.59f)+.14f);x=powf(fmaxf(x,0),1/2.2f)+g;fputc(x<0?0:x>1?255:(int)(x*255),f);}}
 fclose(f);}

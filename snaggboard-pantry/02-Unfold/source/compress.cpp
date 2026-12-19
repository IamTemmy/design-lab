#include<bits/stdc++.h>
using namespace std;
struct V{
 float x,y,z;
 V operator+(V a)const{return{x+a.x,y+a.y,z+a.z};}
 V operator-(V a)const{return{x-a.x,y-a.y,z-a.z};}
 V operator*(float r)const{return{x*r,y*r,z*r};}
 float len(){return sqrt(x*x+y*y+z*z);}
};
const int W=91,H=113,N=W*H;
V p[N],v[N],o[N],b[N];
struct Link{int a,b;float len,st;};
vector<Link> links;
int main(){
 mt19937 gen(278);
 for(int j=0;j<H;j++)for(int i=0;i<W;i++){
 int n=i+j*W;
 float x=i-45,y=j-56;
 p[n]=b[n]={x,y,float(1.9*sin(.12*x+.07*y)*cos(.18*y)+.45*sin(.16*x+.11*y)+.5*cos(.23*y-.035*x)+.4*sin(.24*x-.18*y)+.1*sin(.32*y-.43*x)+.03*(gen()%100)/100)};
 for(auto [a,d]:vector<pair<int,int>>{{1,0},{0,1},{1,1},{-1,1},{2,0},{0,2},{3,0},{0,3}}){
 if(i+a<0||i+a>=W||j+d>=H)continue;
 links.push_back({n,n+a+d*W,float(hypot(a,d)),a+d==3?.025f:max(a,d)==2?.21f:.92f});}
 }
 shuffle(links.begin(),links.end(),gen);
 for(int t=0;t<=400;t++){
 float f=min(t/380.f,1.f),r=73-56.2*(1-pow(1-f,1.62));
 for(int k=0;k<N;k++){
 o[k]=p[k];p[k]=p[k]+v[k]*.84f;
 }
 for(int l=0;l<10;l++){
 for(auto [i,j,d,s]:links){
 auto a=p[i]-p[j];auto q=a*(.5f*s*(1-d/max(.00001f,a.len())));
 p[i]=p[i]-q;p[j]=p[j]+q;
 }
 for(auto &a:p){float rx=13+32*pow(1-f,1.6),ry=14+42*pow(1-f,2.1);a.x+=.32*(clamp(a.x,-rx,rx)-a.x);a.y+=.32*(clamp(a.y,-ry,ry)-a.y);float d=a.len();float R=r+f*f*(1.55*sin(a.x*.27+a.y*.34)*cos(.23*a.z)+1.1*cos(.32*a.z+.21*a.x));if(t<395&&d>R)a=a*(.72+.28*R/d);}
 }
 for(int k=0;k<N;k++)v[k]=p[k]-o[k];
 if(t%5==0)fwrite(p,sizeof(V),N,stdout);
 }
}

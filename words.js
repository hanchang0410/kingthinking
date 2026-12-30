// 단어 찾기: 유의어·비슷한 느낌·반의어·비슷한 소리
const Words=(()=>{
  let W=[],ix=new Map(),syn=new Map(),heads=new Map(),ant=new Map(),J=[];
  const push=(m,k,v)=>{if(!m.has(k))m.set(k,[]);const a=m.get(k);if(!a.includes(v))a.push(v)};
  async function load(){
    const [w,t]=await Promise.all(['data/words.json','data/thesaurus.json'].map(u=>fetch(u).then(r=>{if(!r.ok)throw Error(r.status);return r.json()})));
    W=w;W.forEach((r,i)=>ix.set(r[0],i));
    for(const r of t){
      if(r.s){heads.set(r.s[0],r.s.slice(1));for(const a of r.s)for(const b of r.s)if(a!==b&&a!==r.s[0])push(syn,a,b)}
      else for(const o of r.o){push(ant,r.a,o)}
    }
    for(const [a,os] of [...ant])for(const o of os)push(ant,o,a);
    J=W.map(r=>sound(r[0],r[1]));
  }
  // 소리: 받침 중화, 연음, 비슷한 모음 통합
  const FIN=[0,1,1,1,4,4,4,7,8,1,16,8,8,8,17,8,16,17,17,7,7,21,7,7,1,7,17,7];
  const LINK=[-1,0,1,9,2,12,18,3,5,0,6,7,9,16,17,18,6,7,9,9,10,-1,12,14,15,16,17,18];
  const V={5:1,7:3,11:10,15:10};
  function sound(w,pos){
    if((pos==='v'||pos==='a')&&w.length>1&&w.endsWith('다'))w=w.slice(0,-1);
    const s=[...w].filter(c=>c>='가'&&c<='힣').map(c=>{const n=c.charCodeAt(0)-44032;return[Math.floor(n/588),Math.floor(n%588/28),n%28]});
    for(let i=0;i<s.length;i++){const f=s[i][2],nx=s[i+1];
      if(f&&nx&&nx[0]===11&&LINK[f]>=0&&f!==21){nx[0]=LINK[f]===18?11:LINK[f];s[i][2]=0}
      else s[i][2]=FIN[f];
      s[i][1]=V[s[i][1]]??s[i][1]}
    return s}
  const IC=[0,0,1,2,2,3,4,5,5,6,6,7,8,8,8,0,2,5,9],VN=['0,2','4,6','8,12','13,17','4,8','13,18','18,20','1,3'];
  const ci=(a,b)=>a===b?0:IC[a]===IC[b]?.3:(a===2&&b===5)||(a===5&&b===2)?.5:1;
  const cv=(a,b)=>a===b?0:VN.includes(a<b?a+','+b:b+','+a)?.4:1;
  const cf=(a,b)=>a===b?0:(!a||!b)?.8:.6;
  const cs=(a,b)=>(ci(a[0],b[0])+1.2*cv(a[1],b[1])+.8*cf(a[2],b[2]))/3;
  function dist(a,b){let p=b.map((_,i)=>(i+1)*.8);p.unshift(0);
    for(let i=1;i<=a.length;i++){const c=[i*.8];for(let j=1;j<=b.length;j++)c[j]=Math.min(p[j]+.8,c[j-1]+.8,p[j-1]+cs(a[i-1],b[j-1]));p=c}
    return p[b.length]}
  function stem(w){return w.endsWith('하다')?w.slice(0,-2):w.endsWith('다')?w.slice(0,-1):w}
  // 활용형·조사가 붙은 말을 사전에 있는 꼴로
  function known(w){
    const has=x=>ix.has(x)||ant.has(x)||heads.has(x)||syn.has(x);
    if(has(w))return w;
    const tr=[w+'다',w+'하다',w.replace(/(한|하게|해서|해|하고|하는|했던|했다|함)$/,'하다')];
    const c=w.at(-1),n=c?c.charCodeAt(0)-44032:-1;
    if(n>=0&&(n%28===4||n%28===8))tr.push(w.slice(0,-1)+String.fromCharCode(44032+n-n%28)+'다');
    tr.push(w.replace(/(은|는|을|고|게|던|지)$/,'다'),w.replace(/(운|워|웠던)$/,'')+'',w.replace(/(은|는|이|가|을|를|의|에|도|로|으로|에서|처럼|들)$/,''));
    if(/운$/.test(w)&&w.length>1){const p=w.at(-2).charCodeAt(0)-44032;if(p>=0&&p%28===0)tr.unshift(w.slice(0,-2)+String.fromCharCode(44032+p+17)+'다')}
    for(const x of tr)if(x&&x.length>=1&&has(x)&&(x.length>1||w.length<3))return x;
    for(let L=w.length-1;L>1;L--)for(let i=0;i+L<=w.length;i++){const x=w.slice(i,i+L);if(has(x))return x}
    return null}
  function look(q){
    const w=known(q),uniq=(a,...no)=>[...new Set(a)].filter(x=>x!==w&&x!==q&&!no.some(n=>n.includes(x)));
    let s=[],a=[],f=[];
    if(w){
      const alt=w.endsWith('하다')?w.slice(0,-2):null,ks=[w,alt].filter(Boolean);
      const get=k=>[...(heads.get(k)||[]),...(syn.get(k)||[])];
      s=uniq(get(w));if(!s.length&&alt)s=uniq(get(alt).map(x=>ix.has(x+'하다')?x+'하다':x));
      a=uniq(ks.flatMap(k=>ant.get(k)||[]));
      if(!a.length)a=uniq((heads.get(w)||s.slice(0,3)).slice(0,3).flatMap(k=>ant.get(k)||[]),s).slice(0,6);
      s=uniq(s,a).slice(0,16);
      const i=ix.get(w);if(i!=null)f=uniq(W[i][2].map(j=>W[j][0]),s,a);
    }
    const base=w&&stem(w)===stem(q)?w:q,me=sound(base,base.endsWith('다')&&w===base&&w?(W[ix.get(w)]||[])[1]:''),near=[],rhyme=[];
    if(me.length)for(let i=0;i<W.length;i++){
      const o=J[i],x=W[i][0];if(!o.length||x===q||x===w)continue;
      const sx=stem(x),sq=stem(base);
      if(sx.length>1&&sq.length>1&&(sx.includes(sq)||sq.includes(sx)))continue;
      if(Math.abs(o.length-me.length)<2){const m=Math.max(o.length,me.length),v=1-dist(me,o)/m-i/W.length*.06;if(v>.6)near.push([v,x])}
      const A=me.at(-1),B=o.at(-1);
      if(A[1]===B[1]&&A[2]===B[2]&&o.length>1){let v=1-.35*ci(A[0],B[0]);if(me.length>1){const c=me.at(-2),d=o.at(-2);v+=c[1]===d[1]?.6:0;v+=c[2]===d[2]?.25:0}v-=i/W.length*.25+(Math.abs(o.length-me.length)*.15);rhyme.push([v,x])}
    }
    const top=(l,n,no=[])=>l.sort((p,r)=>r[0]-p[0]).map(r=>r[1]).filter(x=>!no.includes(x)).slice(0,n);
    const nr=top(near,14);
    return{q,w,s,f,a,near:nr,rhyme:top(rhyme,12,nr)}}
  const pick=()=>{for(;;){const r=W[Math.floor(Math.random()*4200)];if(r&&r[1]==='n'&&r[0].length>1&&!/(부|위|청|당|원|률|액|법|죄|팀|장관|의원|대통령)$/.test(r[0]))return r[0]}};
  return{load,look,pick,get size(){return W.length}}
})();

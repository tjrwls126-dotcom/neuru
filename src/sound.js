// 음악과 효과음: 규칙으로 즉석에서 만들어 내는 오리지널
let c,m,on=true,mu=true,next=0,step=0,deg=2;const S=[0,2,5,7,9];
export function wake(){if(!c){const A=window.AudioContext||window.webkitAudioContext;if(!A)return;c=new A();m=c.createGain();m.gain.value=.22;m.connect(c.destination);next=c.currentTime+.1;setInterval(seq,120)}if(c.state==='suspended')c.resume()}
export const setSound=(a,b)=>{on=a;mu=b};
function n(f,t,d,v,ty='triangle'){const o=c.createOscillator(),g=c.createGain();o.type=ty;o.frequency.value=f;g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v,t+.012);g.gain.exponentialRampToValueAtTime(.001,t+d);o.connect(g);g.connect(m);o.start(t);o.stop(t+d+.02)}
const hz=d=>196*2**((Math.floor(d/5)*12+S[((d%5)+5)%5])/12);
function seq(){if(!mu||c.state!=='running'){next=c.currentTime+.1;return}while(next<c.currentTime+.4){const b=step%16,bar=Math.floor(step/16)%4,root=[0,3,1,2][bar];if(b%8===0)n(hz(root-5),next,1.3,.32,'sine');if(b%4===2)n(hz(root+2),next,.5,.09);if([0,3,6,8,11,14].includes(b)&&Math.random()<.72){deg=Math.max(2,Math.min(11,deg+Math.floor(Math.random()*5)-2));if(b===0)deg=root+5;n(hz(deg),next,.55,.15)}next+=.21;step++}}
export function sfx(k){if(!c||!on||c.state!=='running')return;const t=c.currentTime,q={coin:[[9,.07,.1]],tap:[[7,.05,.12]],build:[[2,.08,.25],[4,.08,.25],[7,.16,.25]],good:[[5,.1,.25],[7,.1,.25],[9,.1,.25],[12,.35,.28]],big:[[5,.13,.3],[7,.13,.3],[10,.13,.3],[9,.13,.3],[12,.13,.3],[15,.6,.32]],no:[[1,.14,.2],[0,.2,.2]]}[k]||[];let o=0;for(const[d,l,v]of q){n(hz(d),t+o,l+.12,v,k==='coin'?'sine':'triangle');o+=l}}

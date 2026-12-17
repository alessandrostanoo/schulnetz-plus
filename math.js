(function(g){
 const num=x=>{const s=String(x??'').trim().replace(',','.');return /^[-+]?(?:\d+(?:\.\d*)?|\.\d+)$/.test(s)&&Number.isFinite(Number(s))?Number(s):null};
 let scale={min:1,max:6,pass:4,high:true};
 const setScale=s=>{scale=s}; const grade=x=>Number.isFinite(x)&&x>=scale.min&&x<=scale.max;
 const sufficient=x=>grade(x)&&(scale.high?x>=scale.pass:x<=scale.pass);
 const delta=x=>scale.high?x-scale.pass:scale.pass-x;
 const mean=a=>{let v=0,w=0;for(const x of a)if(grade(x.grade)&&Number.isFinite(x.weight)&&x.weight>0){v+=x.grade*x.weight;w+=x.weight}return w?v/w:null};
 const weight=a=>a.filter(x=>grade(x.grade)&&x.weight>0).reduce((s,x)=>s+x.weight,0);
 const round=(n,step=.5)=>grade(n)?Math.max(scale.min,Math.min(scale.max,Math.round((n+1e-10)/step)*step)):null;
 const needed=(avg,w,target,next)=>grade(target)&&Number.isFinite(next)&&next>0&&Number.isFinite(w)&&w>=0&&(w===0||grade(avg))?(target*(w+next)-(avg??0)*w)/next:null;
 const points=(p,max)=>Number.isFinite(p)&&Number.isFinite(max)&&p>=0&&max>0&&p<=max?scale.high?scale.min+(scale.max-scale.min)*p/max:scale.max-(scale.max-scale.min)*p/max:null;
 const promotion=(rows,cfg)=>{const chosen=rows.filter(r=>r.include),known=chosen.filter(r=>grade(r.final)),missing=chosen.filter(r=>!grade(r.final));const sorted=[...known].sort((a,b)=>delta(a.final)-delta(b.final));let plus=0,minus=0;known.forEach(r=>{plus+=Math.max(0,delta(r.final));minus+=Math.max(0,-delta(r.final))});const margin=plus-2*minus,lowest=sorted.slice(0,5),sum=lowest.length===5?lowest.reduce((s,r)=>s+r.final,0):null,fail=known.filter(r=>!sufficient(r.final)).length;const fundamental=known.filter(r=>/^(Deutsch|Mathematik)$/i.test(r.name.trim())&&!sufficient(r.final)).length;const checks=[{name:'Doppelte Kompensation',ok:margin>=-1e-9,active:cfg.compensation!==false},{name:'19-Punkte-Regel',ok:sum===null?null:sum>=19-1e-9,active:cfg.rule19&&scale.high&&scale.min===1&&scale.max===6},{name:'Anzahl ungenügender Noten',ok:fail<=cfg.maxFail,active:cfg.limit},{name:'Ungenügende Noten DE/MA',ok:fundamental<=cfg.maxCore,active:cfg.core}].filter(x=>Boolean(x.active));return {plus,minus,margin,lowest,sum,fail,fundamental,missing,checks,complete:chosen.length>0&&!missing.length&&(!checks.some(x=>x.name==='19-Punkte-Regel')||sum!==null),pass:chosen.length>0&&!missing.length&&checks.length>0&&checks.every(x=>x.ok===true)}};
 const chde=n=>Number.isFinite(n)&&n>=1&&n<=6?Math.min(6,1+(6-n)*1.5):null;
 const dech=n=>Number.isFinite(n)&&n>=1&&n<=6?6-(n-1)/1.5:null;
 const matura=(prior,pct,oral,written,target)=>{if(!grade(prior)||!Number.isFinite(pct)||pct<0||pct>100)return {};const w=pct/100;return {final:grade(oral)&&grade(written)?prior*w+(oral+written)/2*(1-w):null,need:grade(target)&&w<1?(target-prior*w)/(1-w):null}};
 g.SNPmath={num,grade,setScale,sufficient,delta,mean,weight,round,needed,points,promotion,chde,dech,matura};if(typeof module!=='undefined')module.exports=g.SNPmath;
})(globalThis);

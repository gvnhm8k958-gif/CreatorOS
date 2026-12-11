/* CreatorOS workspace: local-first data and reporting */
(function(root){
'use strict';
const C=typeof module==='object'&&module.exports?require('./core.js'):root.CreatorOS;
const empty=()=>({version:2,deals:[],ledger:[],content:[],analytics:[]});
const platforms=['TikTok','Instagram','YouTube','Facebook','Snapchat','Other'];
const stages=['Idea','Script','Filming','Editing','Scheduled','Published'];
function str(v,max=200){if(typeof v!=='string'||!v.trim()||v.length>max)throw Error('Invalid text field');return v.trim();}
function date(v){if(typeof v!=='string'||!/^\d{4}-\d{2}-\d{2}$/.test(v)||!Number.isFinite(Date.parse(v))||new Date(v).toISOString().slice(0,10)!==v)throw Error('Invalid calendar date');return v;}
function number(v,integer=false){if(v===''||v==null||!['number','string'].includes(typeof v))throw Error('Number required');const n=Number(v);if(!Number.isFinite(n)||n<0||n>1e12||(integer&&!Number.isInteger(n)))throw Error('Invalid number');return n;}
const cash=v=>Math.round(number(v)*100)/100;
function choice(v,choices){if(!choices.includes(v))throw Error('Invalid selection');return v;}
const id=v=>str(v,100);
function validate(kind,x){
if(!x||typeof x!=='object')throw Error('Invalid record');
const base={id:id(x.id)};
if(kind==='deals')return {...C.deal(x),...base,due:x.due?date(x.due):'',deliverables:String(x.deliverables||'').slice(0,500),rightsMonths:number(x.rightsMonths??0,true)};
if(kind==='ledger')return {...base,date:date(x.date),type:choice(x.type,['Income','Expense']),category:str(x.category,80),description:str(x.description),amount:cash(x.amount)};
if(kind==='content')return {...base,date:date(x.date),title:str(x.title),platform:choice(x.platform,platforms),stage:choice(x.stage,stages)};
if(kind==='analytics')return {...base,date:date(x.date),platform:choice(x.platform,platforms),title:str(x.title),views:number(x.views,true),likes:number(x.likes,true),comments:number(x.comments,true),shares:number(x.shares,true),revenue:cash(x.revenue)};
throw Error('Unknown collection');
}
function restore(raw){const x=typeof raw==='string'?JSON.parse(raw):raw;if(!x||x.version!==2)throw Error('Unsupported backup version');const out=empty();for(const k of ['deals','ledger','content','analytics']){if(!Array.isArray(x[k])||x[k].length>10000)throw Error('Invalid collection: '+k);out[k]=x[k].map(v=>validate(k,v));if(new Set(out[k].map(v=>v.id)).size!==out[k].length)throw Error('Duplicate record IDs');}return out;}
function financial(rows,month=''){const filtered=rows.map(x=>validate('ledger',x)).filter(x=>!month||x.date.startsWith(month));let income=0,expense=0;for(const x of filtered){if(x.type==='Income')income+=Math.round(x.amount*100);else expense+=Math.round(x.amount*100);}return {income:income/100,expense:expense/100,net:(income-expense)/100};}
function metrics(rows){const t={views:0,likes:0,comments:0,shares:0,revenue:0};for(const x of rows.map(v=>validate('analytics',v))){for(const k of Object.keys(t))t[k]+=k==='revenue'?Math.round(x[k]*100):x[k];}t.revenue/=100;return {...t,engagement:t.views?(t.likes+t.comments+t.shares)/t.views*100:0,rpm:t.views?t.revenue/t.views*1000:0};}
function deadlines(deals,content,today){date(today);return [...deals.filter(x=>x.due&&!['Paid','Declined'].includes(x.status)).map(x=>({date:x.due,title:x.name,kind:'Partnership'})),...content.filter(x=>x.stage!=='Published').map(x=>({date:x.date,title:x.title,kind:'Content'}))].sort((a,b)=>a.date.localeCompare(b.date)).map(x=>({...x,overdue:x.date<today}));}
function csv(rows,keys){const escape=v=>{let s=String(v??'');if(typeof v==='string'&&/^[\s]*[=+@\-\t\r]/.test(s))s="'"+s;return '"'+s.replace(/"/g,'""')+'"';};return [keys.map(escape).join(','),...rows.map(x=>keys.map(k=>escape(x[k])).join(','))].join('\r\n');}
const api={empty,platforms,stages,validate,restore,financial,metrics,deadlines,csv};if(typeof module==='object'&&module.exports)module.exports=api;else root.Workspace=api;
})(typeof globalThis==='object'?globalThis:this);

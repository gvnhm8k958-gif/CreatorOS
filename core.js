'use strict';
(function(root){
  const statuses=['Prospect','Negotiating','Agreed','Delivered','Paid','Declined'];
  function num(v){const n=Number(v);if(!Number.isFinite(n)||n<0||n>1e12)throw Error('Enter a nonnegative number up to 1 trillion.');return n;}
  const round=n=>Math.round((n+Number.EPSILON)*100)/100;
  function quote({views,cpm,floor,usage,months,extras}){const base=Math.max(num(floor),num(views)*num(cpm)/1000);const rights=base*num(usage)/100*num(months);return {base:round(base),rights:round(rights),total:round(base+rights+num(extras))};}
  function deal(d){if(!d||typeof d.name!=='string'||!d.name.trim()||d.name.length>150)throw Error('Brand name required (150 characters maximum).');if(!statuses.includes(d.status))throw Error('Invalid status.');const due=String(d.due||'');if(due&&!/^\d{4}-\d{2}-\d{2}$/.test(due))throw Error('Invalid due date.');return {id:String(d.id||''),name:d.name.trim(),amount:round(num(d.amount)),status:d.status,due};}
  function totals(ds){return ds.map(deal).reduce((a,d)=>{if(d.status==='Paid')a.paid+=d.amount;else if(['Agreed','Delivered'].includes(d.status))a.outstanding+=d.amount;else if(['Prospect','Negotiating'].includes(d.status))a.pipeline+=d.amount;return a;},{paid:0,outstanding:0,pipeline:0});}
  function revenue({views,rpm,other,expenses}){const platform=num(views)*num(rpm)/1000;return {platform:round(platform),net:round(platform+num(other)-num(expenses))};}
  const api={statuses,quote,deal,totals,revenue};if(typeof module!=='undefined'&&module.exports)module.exports=api;else root.CreatorOS=api;
})(typeof globalThis!=='undefined'?globalThis:this);

const test=require('node:test');const assert=require('node:assert/strict');const C=require('./core.js');
test('quote includes usage rights and extras',()=>assert.deepEqual(C.quote({views:50000,cpm:20,floor:500,usage:15,months:2,extras:100}),{base:1000,rights:300,total:1400}));
test('minimum fee applies',()=>assert.equal(C.quote({views:100,cpm:20,floor:500,usage:0,months:0,extras:0}).total,500));
test('negative values rejected',()=>assert.throws(()=>C.revenue({views:-1,rpm:2,other:0,expenses:0})));
test('revenue includes expenses',()=>assert.deepEqual(C.revenue({views:100000,rpm:2,other:300,expenses:50}),{platform:200,net:450}));
test('partnership totals exclude declined',()=>assert.deepEqual(C.totals([{name:'A',amount:100,status:'Paid'},{name:'B',amount:200,status:'Agreed'},{name:'C',amount:300,status:'Negotiating'},{name:'D',amount:400,status:'Declined'}]),{paid:100,outstanding:200,pipeline:300}));
test('invalid status rejected',()=>assert.throws(()=>C.deal({name:'Brand',amount:10,status:'Unknown'})));

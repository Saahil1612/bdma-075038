// Run from assignment1 with mongosh. Uses a disposable database.
const d = db.getSiblingDB("smartmart_assignment1");
const fs = require("fs");
for (const name of ["customers","products","orders"]) {
 const lines=fs.readFileSync("data/"+name+".csv","utf8").trim().split(/\r?\n/);
 const keys=lines.shift().split(",");
 const docs=lines.map(line=>Object.fromEntries(line.split(",").map((v,i)=>[keys[i],["age","price","stock","quantity","unit_price","total_amount"].includes(keys[i])?Number(v):keys[i]==="order_date"?new Date(v):v])));
 const key={customers:"customer_id",products:"product_id",orders:"order_id"}[name];
 d[name].createIndex({[key]:1},{unique:true});
 for(const doc of docs) d[name].replaceOne({[key]:doc[key]},doc,{upsert:true});
 print(name+" count: "+d[name].countDocuments());
}
printjson(d.products.find({stock:{$lt:20}}).toArray());
printjson(d.orders.countDocuments({status:"Completed"}));
printjson(d.orders.aggregate([{$match:{status:"Completed"}},{$group:{_id:null,revenue:{$sum:"$total_amount"}}}]).toArray());
printjson(d.orders.find({$expr:{$ne:["$total_amount",{$multiply:["$quantity","$unit_price"]}]}}).toArray());
for(const [collection,key] of [["customers","customer_id"],["products","product_id"]]) printjson(d.orders.aggregate([{$lookup:{from:collection,localField:key,foreignField:key,as:"matched"}},{$match:{matched:{$size:0}}}]).toArray());

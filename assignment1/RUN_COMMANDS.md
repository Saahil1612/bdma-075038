# Runnable MongoDB commands

## Prerequisites
Install MongoDB Shell (mongosh) and Git. Have a running local MongoDB instance, or an Atlas connection with write access.

## Run from a terminal (PowerShell, Command Prompt, or macOS/Linux)

```sh
git clone https://github.com/Saahil1612/bdma-075038.git
cd bdma-075038/assignment1
mongosh "mongodb://localhost:27017" --file queries.js
```

For Atlas, replace the local URI with your own Atlas connection URI. Never commit credentials. The script uses the database `smartmart_assignment1`, imports the cleaned CSVs using upserts and unique indexes, and prints query and validation results. Use a fresh database for reproducible counts.

## Run individual queries in mongosh after import

```javascript
use smartmart_assignment1
db.customers.countDocuments()
db.products.countDocuments()
db.orders.countDocuments()
db.products.find({stock: {$lt: 20}})
db.orders.countDocuments({status: "Completed"})
db.orders.aggregate([{$match:{status:"Completed"}},{$group:{_id:null,revenue:{$sum:"$total_amount"}}}])
```

Expected counts: 50 customers, 30 products, 200 orders, 125 completed orders, 5 low-stock products and INR 162810 completed-order revenue. These values were calculated independently from CSV data; MongoDB execution has not been verified.

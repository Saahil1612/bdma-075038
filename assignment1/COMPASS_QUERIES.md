# MongoDB Compass GUI — Assignment 1

## Import data
Connect to your MongoDB instance in Compass. Create database `smartmart_assignment1` and collections `customers`, `products`, `orders`. In each collection choose Add Data > Import JSON or CSV file and import the matching cleaned CSV from data/. Set numeric fields (age, price, stock, quantity, unit_price, total_amount) to numeric types in the CSV import preview. Keep IDs and status as strings; choose Date for order_date if supported, otherwise keep ISO date strings. Import each file once into an empty collection.

## Documents tab
Paste only the following objects into the Filter field of the indicated collection and click Find. Do not paste db.collection.find() into the Filter field.

### 1. All customers (50)
Customers filter:
```json
{}
```

### 2. Customers in Delhi
Customers filter:
```json
{"city":"Delhi"}
```

### 3. Low stock products (5)
Products filter:
```json
{"stock":{"$lt":20}}
```

### 4. Completed orders (125)
Orders filter:
```json
{"status":"Completed"}
```

### 5. High value completed orders
Orders filter:
```json
{"status":"Completed","total_amount":{"$gte":1000}}
```
Sort field (Options):
```json
{"total_amount":-1}
```

### 6. Incorrect transaction amounts (expected zero)
Orders filter:
```json
{"$expr":{"$ne":["$total_amount",{"$multiply":["$quantity","$unit_price"]}]}}
```

## Aggregations tab
Open the orders collection, select Aggregations, switch to Text mode (or use the stage builder, adding each stage separately), paste the entire pipeline and click Run.

### 7. Completed revenue (162810 INR)
```json
[
  {"$match":{"status":"Completed"}},
  {"$group":{"_id":null,"revenue":{"$sum":"$total_amount"},"order_count":{"$sum":1}}}
]
```

### 8. Orders with missing customer references (expected zero)
```json
[
  {"$lookup":{"from":"customers","localField":"customer_id","foreignField":"customer_id","as":"matched"}},
  {"$match":{"matched":{"$size":0}}}
]
```

### 9. Orders with missing product references (expected zero)
```json
[
  {"$lookup":{"from":"products","localField":"product_id","foreignField":"product_id","as":"matched"}},
  {"$match":{"matched":{"$size":0}}}
]
```

### 10. Duplicate order IDs (expected zero)
```json
[
  {"$group":{"_id":"$order_id","count":{"$sum":1}}},
  {"$match":{"count":{"$gt":1}}}
]
```

Expected outputs were independently calculated from the CSVs. Compass execution has not been performed. No Excel formulas are required.

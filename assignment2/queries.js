const d=db.getSiblingDB('quickbite_assignment2');
printjson(d.orders.aggregate([{"$match":{"status":"Delivered"}},{"$group":{"_id":"$restaurant","orders":{"$sum":1},"revenue":{"$sum":"$order_amount"}}},{"$sort":{"revenue":-1,"_id":1}}]).toArray());
printjson(d.orders.aggregate([{"$match":{"status":"Delivered"}},{"$group":{"_id":"$area","orders":{"$sum":1},"avg_minutes":{"$avg":"$delivery_minutes"},"avg_rating":{"$avg":"$rating"}}},{"$project":{"orders":1,"avg_minutes":{"$round":["$avg_minutes",2]},"avg_rating":{"$round":["$avg_rating",2]}}},{"$sort":{"avg_minutes":-1,"_id":1}}]).toArray());

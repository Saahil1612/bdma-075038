# MongoDB Compass GUI

Create database quickbite_assignment2 and collection orders. Import data/orders.csv into an empty collection using Add Data > Import JSON or CSV. Set order_amount, delivery_minutes and rating to numeric types. Open Aggregations > Text mode, paste each pipeline separately and click Run.

## Problem 1: Restaurant performance
```json
[
  {
    "$match": {
      "status": "Delivered"
    }
  },
  {
    "$group": {
      "_id": "$restaurant",
      "orders": {
        "$sum": 1
      },
      "revenue": {
        "$sum": "$order_amount"
      }
    }
  },
  {
    "$sort": {
      "revenue": -1,
      "_id": 1
    }
  }
]
```
## Problem 2: Delivery performance by area
```json
[
  {
    "$match": {
      "status": "Delivered"
    }
  },
  {
    "$group": {
      "_id": "$area",
      "orders": {
        "$sum": 1
      },
      "avg_minutes": {
        "$avg": "$delivery_minutes"
      },
      "avg_rating": {
        "$avg": "$rating"
      }
    }
  },
  {
    "$project": {
      "orders": 1,
      "avg_minutes": {
        "$round": [
          "$avg_minutes",
          2
        ]
      },
      "avg_rating": {
        "$round": [
          "$avg_rating",
          2
        ]
      }
    }
  },
  {
    "$sort": {
      "avg_minutes": -1,
      "_id": 1
    }
  }
]
```
## Validation filter (Documents tab)
```json
{"status":"Delivered"}
```
Expected delivered count: 163.

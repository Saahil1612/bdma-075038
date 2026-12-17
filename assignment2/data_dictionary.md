# Data dictionary

| Field | Type | Description |
|---|---|---|
| order_id | String | Unique order ID |
| restaurant | String | Restaurant name |
| area | String | Delivery city |
| order_date | ISO date string | Order date |
| order_amount | Number | Order value in INR |
| delivery_minutes | Integer | Simulated delivery duration |
| rating | Integer | Simulated customer rating 1–5 |
| status | String | Delivered or Cancelled |

One document per order. Cancelled rows contain simulated duration and rating placeholders and are excluded from performance analysis.

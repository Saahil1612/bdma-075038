# Data dictionary

| Collection | Field | Type | Meaning |
|---|---|---|---|
| customers | customer_id | string | Unique customer key |
| customers | name | string | Synthetic name |
| customers | city | string | City |
| customers | age | integer | Age in years |
| products | product_id | string | Unique product key |
| products | product_name | string | Item name |
| products | category | string | Product group |
| products | price | number | Price in INR |
| products | stock | integer | Units available |
| orders | order_id | string | Unique order key |
| orders | customer_id | string | Customer reference |
| orders | product_id | string | Product reference |
| orders | quantity | integer | Units ordered |
| orders | unit_price | number | Price per unit in INR |
| orders | total_amount | number | Quantity times unit price |
| orders | order_date | date | Order date |
| orders | status | string | Completed, Pending or Cancelled |

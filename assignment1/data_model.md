# Data model

Customers (1) → (many) Orders; Products (1) → (many) Orders. Each order references one customer and one product using their IDs. Separate collections avoid repeating master data. Each order represents a single product purchase.

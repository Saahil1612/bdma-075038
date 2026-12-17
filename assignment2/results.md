# Results

Computed independently from CSV, not MongoDB execution.

## Restaurant performance
| Restaurant | Delivered orders | Revenue (INR) |
|---|---:|---:|
| Spice Hub | 46 | 26579 |
| Curry Kitchen | 24 | 13794 |
| Wok Express | 23 | 13508 |
| Urban Bites | 24 | 13128 |
| Pizza Corner | 23 | 13114 |
| Bowl House | 23 | 12695 |

Spice Hub leads revenue. Review its product mix and promotion strategy before replicating it elsewhere.

## Delivery performance
| Area | Delivered orders | Average minutes | Average rating |
|---|---:|---:|---:|
| Ghaziabad | 36 | 47.97 | 2.67 |
| Gurugram | 36 | 40.86 | 3.86 |
| Noida | 37 | 34.03 | 4.24 |
| Delhi | 54 | 27.04 | 4.59 |

Ghaziabad has the longest average delivery duration. Investigate rider availability and routing before changing staffing. Ratings and delivery times are synthetically linked, so their relationship is not causal evidence.

## Verification
180 unique IDs; 163 delivered orders; 17 cancelled orders; delivered revenue INR 92818. Group counts reconcile to delivered count. Cancelled orders excluded. Limitations: synthetic single-month data, no costs, distance or rider data; revenue is gross order value, not platform profit.

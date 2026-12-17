# BDMA Assignment 1 — SmartMart MongoDB Technical Due Diligence

**Student:** Saahil Srivastava  
**Roll No.:** 075038  
**College:** FORE School of Management  
**Programme:** PGDM (BDA)  
**Subject:** BDMA  
**Repository:** [Saahil1612/bdma-075038](https://github.com/Saahil1612/bdma-075038)  
**Assignment:** Assignment 1 — SmartMart Retail Management  
**Review date:** 17 December 2026

## 1. Executive Summary

The SmartMart cleaned dataset and its documented query logic were reviewed against the repository. The cleaned CSVs contain 280 records across three collections. Independent recalculation from the committed CSV files confirms the numerical results listed in this report.

A separate live MongoDB Atlas audit is described in the verification record supplied for this review. That record reports that the equivalent database operations were run successfully in a temporary audit database and that no existing databases or collections were modified. The repository itself does not contain Atlas execution logs, screenshots, or a reproducible audit transcript. Accordingly, live execution is reported as evidence supplied for this review, not as an execution independently reproduced from the repository during this review.

**Overall conclusion:** The cleaned CSV data and the stated query results are internally consistent. A small number of documentation and evidence gaps remain before the repository can be considered fully auditable.

## 2. Dataset Verification

The committed cleaned CSV files were inspected and their record counts recalculated.

| Collection | Verified records |
|---|---:|
| Customers | 50 |
| Products | 30 |
| Orders | 200 |
| **Total** | **280** |

## 3. Query and Aggregation Results

The following values were independently recalculated from the committed cleaned CSV files. The supplied Atlas audit record reports matching live results.

| Test | Expected / recalculated | Result |
|---|---:|---|
| Completed orders | 125 | PASS |
| Completed-order revenue | ₹162,810 | PASS |
| Low-stock products (stock below 20) | 5 | PASS |
| Delhi customers | 10 | PASS |
| High-value completed orders (₹1,000 or more) | 62 | PASS |
| Incorrect order totals | 0 | PASS |
| Orders with missing customer references | 0 | PASS |
| Orders with missing product references | 0 | PASS |
| Duplicate order IDs | 0 | PASS |

### Order status distribution

| Status | Orders |
|---|---:|
| Completed | 125 |
| Cancelled | 34 |
| Pending | 41 |
| **Total** | **200** |

## 4. Data Integrity Checks

The cleaned CSV files were checked for duplicate keys, invalid references, and arithmetic inconsistencies.

- Duplicate customer IDs: zero.
- Duplicate product IDs: zero.
- Duplicate order IDs: zero.
- Orders referencing nonexistent customers: zero.
- Orders referencing nonexistent products: zero.
- Orders where `total_amount` differs from `quantity × unit_price`: zero.

All of these checks passed against the committed cleaned CSV data. The supplied Atlas audit record reports the same outcomes for the temporary audit database.

## 5. Findings and Required Improvements

### A. Customer C001 city correction

The raw customer file records C001's city as ` delhi `, while the cleaned file records it as `Mumbai`. The cleaning log acknowledges this correction but does not include a source document or other evidence establishing Mumbai as the correct city.

**Recommendation:** Verify the city against the original source data. If no source exists, document the change as an explicit synthetic-data assumption rather than presenting it as a verified correction. Do not silently treat whitespace trimming and a city-value replacement as the same cleaning operation.

### B. Unique-index enforcement

The repository's `queries.js` creates unique indexes on `customer_id`, `product_id`, and `order_id`. The cleaned data contains no duplicate keys. However, the supplied audit record says that unique-constraint enforcement was not independently tested in the temporary audit database.

**Recommendation:** In a disposable test database, attempt to insert a second document with an existing key in each collection and confirm that MongoDB rejects it with a duplicate-key error. Record the result. Do not run this test against production or personal databases.

### C. Date-field consistency

The data dictionary describes `order_date` as a date. The Compass guide allows ISO date strings if Date import is unavailable, while `queries.js` converts the values to JavaScript Date objects before writing them to MongoDB.

**Recommendation:** Make BSON Date the intended MongoDB storage type and state this consistently in the README and Compass instructions. If CSV import initially creates strings, convert the field to BSON Date before running date-based queries. The original CSV may continue to store dates as ISO `YYYY-MM-DD` text.

### D. Execution evidence and documentation mismatch

The supplied audit record states that equivalent operations were executed successfully in a separate Atlas audit database, but the current `assignment1/README.md`, `RUN_COMMANDS.md`, and `COMPASS_QUERIES.md` still state that MongoDB execution has not been performed or verified. The supplied record also clarifies that the original `queries.js` file was not executed as a shell script.

**Recommendation:** Retain the distinction between (1) results recalculated from CSVs, (2) equivalent operations run in Atlas, and (3) direct execution of the repository's `queries.js`. Update the repository's instructions and evidence only when the corresponding execution has actually been completed. Add dated screenshots or a redacted execution transcript if permitted. Never include database credentials or connection strings.

## 6. Final Assessment

The cleaned dataset's record counts, query results, order-status distribution, and data-integrity checks are internally consistent when recalculated from the committed CSV files. The supplied verification record reports matching results from a separate live Atlas audit.

The remaining work is primarily auditability and consistency: establish the basis for the C001 city correction, test unique-index enforcement, standardise the intended date type, and align the README and execution guides with the exact level of MongoDB testing completed.

This review covers the repository's current Assignment 1 files and the verification record supplied for this report. It is not a certification against every requirement in the official assignment rubric. It does not claim that the repository's `queries.js` script was directly executed during this review.

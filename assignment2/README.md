# Assignment 2 — F1 performance analytics

**Name:** Saahil Srivastava  
**Roll No.:** 075038  
**College:** FORE School of Management  
**Programme:** PGDM (BDA)  
**Subject:** BDMA (Big Data Management and Analytics)

Source: F1DB contributors, F1DB v2026.23.0, CC BY 4.0 (https://creativecommons.org/licenses/by/4.0/), https://github.com/f1db/f1db. Processed subset obtained from https://github.com/YashAhlawat07/FORE-BDMA-F1-Performance-Analytics/tree/main/data/processed/2015-2026. All nine processed CSV files reproduced without intentional field or row changes.

Two independent business problems: qualifying-to-finish improvement and top-three grid podium conversion. See documentation, queries, outputs, reports and mongodb/COMPASS.md. AI disclosure: ChatGPT developed the analysis, queries and documentation and independently calculated expected results. MongoDB execution has not been verified. The previous QuickBite analysis is superseded.

## Complete dataset
All nine source CSV files are included in data/cleaned: circuits, constructors, drivers, races, constructor standings, driver standings, pit stops, qualifying results and race results. The two queries use only race_results; import the other files into separately named collections if needed. The expected outputs remain based on the same race-result rows.

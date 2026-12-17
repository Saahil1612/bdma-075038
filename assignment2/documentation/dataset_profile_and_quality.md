# Dataset
Source: F1DB contributors, F1DB v2026.23.0, CC BY 4.0 (https://creativecommons.org/licenses/by/4.0/), https://github.com/f1db/f1db. Processed subset obtained from https://github.com/YashAhlawat07/FORE-BDMA-F1-Performance-Analytics/tree/main/data/processed/2015-2026. All nine processed CSV files reproduced without intentional field or row changes.

Rows: 5207. Unique race-driver pairs: 5207. Fields: raceId and year (integer), driverId and constructorId (string identifiers), positionNumber, qualificationPositionNumber and gridPositionNumber (nullable integer), positionText (string classification). One row per race entry. Blank numeric values remain missing, not zero. Only the race_results collection is required for these analyses.

## Complete dataset
All nine source CSV files are included in data/cleaned: circuits, constructors, drivers, races, constructor standings, driver standings, pit stops, qualifying results and race results. The two queries use only race_results; import the other files into separately named collections if needed. The expected outputs remain based on the same race-result rows.

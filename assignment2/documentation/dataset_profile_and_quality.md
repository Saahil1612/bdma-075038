# Dataset
Source: F1DB contributors, F1DB v2026.23.0, CC BY 4.0 (https://creativecommons.org/licenses/by/4.0/), https://github.com/f1db/f1db. Processed subset obtained from https://github.com/YashAhlawat07/FORE-BDMA-F1-Performance-Analytics/tree/main/data/processed/2015-2026. Changes: selected eight fields from race results; no race rows intentionally removed.

Rows: 5207. Unique race-driver pairs: 5207. Fields: raceId and year (integer), driverId and constructorId (string identifiers), positionNumber, qualificationPositionNumber and gridPositionNumber (nullable integer), positionText (string classification). One row per race entry. Blank numeric values remain missing, not zero. Only the race_results collection is required for these analyses.

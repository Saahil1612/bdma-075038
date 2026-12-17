# Compass instructions
Create database F1_analytics_2015-2026 and collection race_results. Import data/cleaned/f1db-races-race-results.csv once into an empty collection. Select integer types for raceId, year and position number fields; select string for positionText, driverId and constructorId. In Aggregations > Text mode paste the entire array from each queries JSON file and click Run. Expected results are in outputs. No shell required.

## Complete dataset
All nine source CSV files are included in data/cleaned: circuits, constructors, drivers, races, constructor standings, driver standings, pit stops, qualifying results and race results. The two queries use only race_results; import the other files into separately named collections if needed. The expected outputs remain based on the same race-result rows.

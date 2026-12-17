# Cleaning log

Raw files deliberately contain synthetic errors. Cleaned files are the corrected reference version. The following differences were observed (including a city correction based on the synthetic reference, not inferred from spelling):

- customers: C001: C001,Aarav Sharma, delhi ,55 → C001,Aarav Sharma,Mumbai,55
- customers: C002: C002, Vihaan Sharma ,Mumbai,47 → C002,Vihaan Sharma,Mumbai,47
- customers: 1 duplicate row(s) removed
- products: P001: P001,Rice, grocery ,290,110 → P001,Rice,Grocery,290,110
- products: P002: P002,Wheat Flour,Grocery,-260,14 → P002,Wheat Flour,Grocery,260,14
- products: 1 duplicate row(s) removed
- orders: O001: O001,C044,P029,5,1150,5750,2026-09-02, completed  → O001,C044,P029,5,1150,5750,2026-09-02,Completed
- orders: O002: O002,C024,P016,2,260,620,2026-03-12,Cancelled → O002,C024,P016,2,260,520,2026-03-12,Cancelled
- orders: O003: O003,C047,P011,4,0,680,2026-01-21,Completed → O003,C047,P011,4,170,680,2026-01-21,Completed
- orders: 1 duplicate row(s) removed

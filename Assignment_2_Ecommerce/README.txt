ASSIGNMENT 2 — E-COMMERCE BUSINESS ANALYSIS (SYNTHETIC DATA)

Important: This package uses a generated synthetic e-commerce dataset, not actual company transactions. It is labelled synthetic throughout. This makes the project reproducible and avoids claiming that simulated values are real. If your instructor specifically requires a publicly sourced real dataset, replace the synthetic file with a permitted dataset and rerun the analysis.

Generation seed: 20261216
Raw line items: 6006
Clean line items: 5988
Delivered line items used for analysis: 5398
Delivered revenue: INR 10,900,023.45

Files:
- data/ecommerce_raw_with_quality_issues.csv : raw file with deliberate issues
- data/ecommerce_transactions_clean.csv : cleaned line-item data
- data/customers.csv and products.csv : reference/master data
- data/data_dictionary.csv : field definitions
- data/product_revenue_analysis.csv, customer_spending_analysis.csv, monthly_revenue.csv, country_revenue.csv : computed outputs
- queries/ecommerce_queries.js : runnable MongoDB aggregation queries
- charts/ : charts used in the report and PPT

Import:
mongoimport --db ecommerce_db --collection transactions --type csv --headerline --file data/ecommerce_transactions_clean.csv

Sales analysis includes only Delivered records. Returned and Cancelled orders are excluded. Revenue is calculated as quantity × unit price × (1 - discount percentage/100).

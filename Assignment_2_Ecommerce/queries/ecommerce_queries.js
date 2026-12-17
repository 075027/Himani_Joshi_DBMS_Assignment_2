// ASSIGNMENT 2 — E-commerce business problems
// Import ecommerce_transactions_clean.csv as collection "transactions".
// mongoimport --db ecommerce_db --collection transactions --type csv --headerline --file ecommerce_transactions_clean.csv
// Sales analyses below include DELIVERED orders only. Returned/cancelled orders are excluded.

use("ecommerce_db");

// Problem 1: Which products generate the highest delivered revenue?
db.transactions.aggregate([
  { $match: { order_status: "Delivered", quantity: { $gt: 0 }, revenue_inr: { $gt: 0 } } },
  { $group: {
      _id: { product_id: "$product_id", product_name: "$product_name" },
      units_sold: { $sum: "$quantity" },
      revenue_inr: { $sum: "$revenue_inr" },
      order_count: { $addToSet: "$order_id" }
  }},
  { $project: { _id: 0, product_id: "$_id.product_id", product_name: "$_id.product_name",
      units_sold: 1, revenue_inr: 1, order_count: { $size: "$order_count" } } },
  { $sort: { revenue_inr: -1 } }
]);

// Problem 2: Which customers contribute the most delivered spend?
db.transactions.aggregate([
  { $match: { order_status: "Delivered", quantity: { $gt: 0 }, revenue_inr: { $gt: 0 } } },
  { $group: {
      _id: "$customer_id",
      total_spend_inr: { $sum: "$revenue_inr" },
      order_ids: { $addToSet: "$order_id" },
      units_bought: { $sum: "$quantity" }
  }},
  { $project: { _id: 0, customer_id: "$_id", total_spend_inr: 1,
      order_count: { $size: "$order_ids" }, units_bought: 1 } },
  { $sort: { total_spend_inr: -1 } },
  { $limit: 20 }
]);

// Supporting query: monthly delivered revenue
db.transactions.aggregate([
  { $match: { order_status: "Delivered" } },
  { $addFields: { month: { $substrBytes: ["$order_date", 0, 7] } } },
  { $group: { _id: "$month", revenue_inr: { $sum: "$revenue_inr" } } },
  { $sort: { _id: 1 } }
]);

// Reconciliation total: compare with cleaned delivered source file.
db.transactions.aggregate([
  { $match: { order_status: "Delivered" } },
  { $group: { _id: null, delivered_revenue_inr: { $sum: "$revenue_inr" },
      line_count: { $sum: 1 }, unique_orders: { $addToSet: "$order_id" } } },
  { $project: { _id: 0, delivered_revenue_inr: 1, line_count: 1,
      unique_order_count: { $size: "$unique_orders" } } }
]);

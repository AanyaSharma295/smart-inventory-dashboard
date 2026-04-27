# Smart Inventory Dashboard – Product Requirements Document (PRD)

## 1. Objective

Develop a web-based inventory management system to track product stock levels, identify low-stock items, and assist in restocking decisions through a real-time dashboard.

---

## 2. Problem Statement

Traditional inventory tracking methods suffer from:

* Lack of real-time visibility
* Manual errors in stock tracking
* Delayed identification of low-stock items
* Inefficient restocking decisions

This system aims to provide **automated monitoring and decision support**.

---

## 3. Goals

* Provide real-time inventory visibility
* Identify low-stock products automatically
* Suggest restocking quantities
* Enable quick stock updates

---

## 4. Target Users

* Small business owners
* Store managers
* Inventory operators

---

## 5. Key Features

### 5.1 Product Management

* Add new products with:

  * Name
  * Current stock
  * Threshold value

---

### 5.2 Inventory Dashboard

* Display all products in tabular format
* Show:

  * Stock
  * Threshold
  * Status
  * Last updated

---

### 5.3 Low Stock Detection

* Condition:

  ```
  stock < threshold
  ```
* Highlight visually (red row / badge)

---

### 5.4 Restock Recommendation

* Formula:

  ```
  suggested_restock = threshold × 2
  ```
* Display alongside each product

---

### 5.5 Stock Update

* Inline stock editing
* Updates database instantly

---

### 5.6 Summary Metrics

* Total products
* Number of low-stock items

---

## 6. Tech Stack

### Frontend

* HTML
* CSS
* JavaScript

### Backend

* Node.js
* Express.js

### Database

* MySQL

---

## 7. System Architecture

Frontend (UI)
→ API Calls
→ Backend (Express)
→ MySQL Database

---

## 8. Database Schema

### Table: products

* id (INT, PK, AUTO_INCREMENT)
* name (VARCHAR)
* stock (INT)
* threshold (INT)
* last_updated (TIMESTAMP)

---

## 9. API Design

### GET /products

Fetch all products

### POST /products

Add product

### PUT /products/:id/stock

Update stock

---

## 10. Business Logic

### Status

* LOW STOCK → stock < threshold
* OK → otherwise

---

### Restock Logic

* threshold × 2

---

## 11. UI/UX Design

* Card-based dashboard
* Table for inventory
* Color-coded status indicators
* Clean, minimal layout

---

## 12. Constraints

* No authentication
* No multi-user system
* Local database only

---

## 13. Future Enhancements

* Notifications for low stock
* Demand forecasting
* Multi-user support
* Cloud deployment

---

## 14. Expected Outcome

A system that improves:

* inventory visibility
* decision-making
* operational efficiency

---

## 15. Learning Outcomes

* Full-stack development
* API design
* Database integration
* UI structuring
* Business logic implementation

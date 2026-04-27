# Smart Inventory Dashboard

## Overview

The Smart Inventory Dashboard is a lightweight web-based application designed to manage and monitor product inventory. It enables users to track stock levels, identify low-stock items, and receive basic restocking recommendations through a clean and intuitive interface.

---

## Features

* Add new products with stock and threshold values
* View all inventory items in a structured dashboard
* Highlight low-stock products automatically
* Generate restock suggestions based on threshold values
* Update stock levels dynamically
* Display real-time analytics (total products and low-stock count)
* Track last updated timestamps

---

## Tech Stack

**Frontend:**

* HTML
* CSS
* JavaScript

**Backend:**

* Node.js
* Express.js

**Database:**

* MySQL

---

## Project Structure

```
inventory-mini/
│
├── server/
│   ├── server.js
│   ├── db.js
│   └── productController.js
│
├── client/
│   ├── index.html
│   ├── styles.css
│   └── script.js
│
├── database.sql
└── README.md
```

---

## API Endpoints

### GET /products

Fetch all products from the database

### POST /products

Add a new product

Request Body:

```
{
  "name": "Product Name",
  "stock": 50,
  "threshold": 20
}
```

### PUT /products/:id/stock

Update stock for a specific product

---

## Database Schema

Table: `products`

* id (INT, AUTO_INCREMENT, PRIMARY KEY)
* name (VARCHAR)
* stock (INT)
* threshold (INT)
* last_updated (TIMESTAMP)

---

## Business Logic

* A product is marked as **LOW STOCK** if:

  ```
  stock < threshold
  ```

* Restock suggestion is calculated as:

  ```
  threshold × 2
  ```

---

## Setup Instructions

### 1. Setup Database

* Open MySQL Workbench
* Run the `database.sql` file

---

### 2. Install Dependencies

```
npm install
```

---

### 3. Start the Server

```
npm start
```

---

### 4. Run the Application

Open in browser:

```
http://localhost:3000
```

---

## Configuration

If your MySQL setup requires a password, update credentials in:

```
server/db.js
```

---

## Future Improvements

* User authentication
* Advanced demand prediction
* Deployment to cloud platforms
* Enhanced analytics dashboard

---

## Conclusion

This project demonstrates a simple yet effective inventory management system combining backend development, database integration, and basic decision-support logic to improve stock visibility and operational efficiency.

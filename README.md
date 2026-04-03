# Inventory_Supply_Project


# 📦Inventory_Supply_Project – Frontend

## 🔍 Search Logic Explanation

The search functionality is implemented using dynamic query filtering in the backend.

* The API (`GET /search`) accepts optional query parameters:

  * `q` → product name (partial match, case-insensitive)
  * `category` → exact match
  * `minPrice` and `maxPrice` → price range filtering

* A filter object is built dynamically based on provided inputs.

* For product search, MongoDB `$regex` is used with case-insensitive option:

  ```js
  product_name: { $regex: q, $options: "i" }
  ```

* Price filtering is handled using:

  ```js
  price: { $gte: minPrice, $lte: maxPrice }
  ```

* Multiple filters can be combined in a single query.

* If no filters are provided, all inventory records are returned.

---

## ⚡ Performance Improvement (For Large Datasets)

To improve performance for large datasets, indexing can be applied.

### Suggested Optimization:

Create an index on frequently queried fields:

```js
db.inventory.createIndex({ product_name: "text", price: 1 })
```

### Benefits:

* Faster text search on product names
* Efficient filtering on price range
* Reduced query execution time

Additionally, indexing `supplier_id` can improve aggregation and grouping queries.

---



# 📦Inventory_Supply_Project – Backend

## 🗄️ Database Schema

This project uses a **NoSQL database (MongoDB)** to manage suppliers and their inventory. The schema is designed to maintain a clear relationship between suppliers and their inventory items.

### 1. Suppliers Collection

Each supplier represents a vendor who provides inventory.

**Fields:**

* `id` (ObjectId): Unique identifier for the supplier
* `name` (String): Name of the supplier
* `city` (String): Location of the supplier

**Example Document:**

```json
{
  "_id": "66f1a2b3c4d5e6f789abcd12",
  "name": "ABC Traders",
  "city": "Delhi"
}
```

---

### 2. Inventory Collection

Each inventory item belongs to a supplier and contains product-related information.

**Fields:**

* `id` (ObjectId): Unique identifier for the inventory item
* `supplier_id` (ObjectId): Reference to the supplier
* `product_name` (String): Name of the product
* `category` (String): Product category
* `quantity` (Number): Available stock (must be ≥ 0)
* `price` (Number): Price per unit (must be > 0)

**Example Document:**

```json
{
  "_id": "77g2b3c4d5e6f789abcd1234",
  "supplier_id": "66f1a2b3c4d5e6f789abcd12",
  "product_name": "Laptop",
  "category": "Electronics",
  "quantity": 10,
  "price": 50000
}
```

---

### 🔗 Relationship

* One **Supplier → Many Inventory Items**
* Implemented using `supplier_id` as a reference.

---

## ⚙️ Why I Choose NoSQL (MongoDB)

I choose MongoDB (NoSQL) over a traditional SQL database for the following reasons:

### 1. Flexible Schema

MongoDB allows dynamic schema design, which means fields can be added or modified without altering the entire database structure. This is useful for inventory systems where product attributes may evolve over time.

---

### 2. Faster Development

Using MongoDB with Mongoose allows rapid development due to:

* Easy JSON-like document structure
* Minimal setup compared to relational databases
* Seamless integration with Node.js

---

### 3. Scalability

MongoDB is horizontally scalable, meaning it can handle large datasets and high traffic by distributing data across multiple servers. This makes it suitable for growing applications like inventory systems.

---

### 5. Natural Fit with JavaScript (MERN Stack)

MongoDB stores data in JSON-like format (JSON), which aligns perfectly with JavaScript objects used in Node.js and React. This reduces transformation overhead and simplifies development.

---

## 🚀 Indexing / Optimization Suggestion

To improve performance, especially for large datasets, indexing can be applied.

### Suggested Index:

```js
db.inventory.createIndex({ product_name: "text", price: 1 })
```

### Why this helps:

* **Faster search queries** on `product_name` (text-based search)
* **Efficient filtering** on price range (`minPrice`, `maxPrice`)
* Improves performance of the `/search` API significantly

---

### Additional Optimization (Optional)

* Index on `supplier_id`:

```js
db.inventory.createIndex({ supplier_id: 1 })
```

👉 Helps in grouping and aggregation queries

---

## 🧠 Summary

* Designed a normalized structure using two collections: Suppliers and Inventory
* Used MongoDB for flexibility, scalability, and performance
* Implemented relationships using ObjectId references
* Applied indexing strategies to optimize search and aggregation queries

---



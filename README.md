# 📦 Inventory Management System

A full-stack Inventory Management System built using React, Node.js, Express.js and MongoDB.

---

## 🚀 Features

- Add Product
- View Products
- Update Product
- Delete Product
- Search Products by Name
- Filter Products by Category
- Highlight Low Stock Products
- Dashboard Statistics
- Inventory Value Calculation
- Responsive UI

---

## 🛠 Tech Stack

### Frontend
- React
- Axios
- React Toastify
- CSS

### Backend
- Node.js
- Express.js
- MongoDB Atlas
- Mongoose

---

## Folder Structure

```
Inventory-Management-System
│
├── backend
│   ├── controllers
│   ├── models
│   ├── routes
│   ├── server.js
│   └── package.json
│
├── frontend
│   ├── src
│   ├── public
│   ├── package.json
│   └── vite.config.js
│
└── README.md
```

---

## REST API Endpoints

### Add Product

POST /products

### Get Products

GET /products

### Update Product

PUT /products/:id

### Delete Product

DELETE /products/:id

### Low Stock Products

GET /products/low-stock

---

## Installation

### Backend

```bash
cd backend
npm install
npm run dev
```

### Frontend

```bash
cd frontend
npm install
npm run dev
```

---

## Environment Variables

Create a `.env` file inside the backend folder:

```env
MONGO_URI=your_mongodb_connection_string
PORT=5000
```

---

## Future Improvements

- User Authentication
- Product Images
- Export to Excel
- Pagination
- Barcode Scanner
- Sales Dashboard

---

## Author

**Shreyas D**

# 📦 Inventory Management System

A full-stack **Inventory Management System** built using **React**, **Node.js**, **Express.js**, and **MongoDB Atlas**.

---

## 🚀 Features

- ➕ Add Product
- 📋 View Products
- ✏️ Update Product
- 🗑️ Delete Product
- 🔍 Search Products by Name
- 📂 Filter Products by Category
- ⚠️ Highlight Low Stock Products
- 📊 Dashboard Statistics
- 💰 Inventory Value Calculation
- 📱 Responsive UI

---

## 🛠️ Tech Stack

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

## 📁 Folder Structure

```text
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
├── README.md
└── .gitignore
```

---

## 📡 REST API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/products` | Add a Product |
| GET | `/products` | Get All Products |
| PUT | `/products/:id` | Update Product |
| DELETE | `/products/:id` | Delete Product |
| GET | `/products/low-stock` | Get Low Stock Products |

---

## ⚙️ Installation

### Clone the Repository

```bash
git clone https://github.com/ShreyasD06/Inventory-Management-System.git
```

### Backend Setup

```bash
cd backend
npm install
npm run dev
```

### Frontend Setup

```bash
cd frontend
npm install
npm run dev
```

---

## 🔐 Environment Variables

Create a `.env` file inside the **backend** folder.

```env
MONGO_URI=your_mongodb_connection_string
PORT=5000
```

---

## ✨ Future Improvements

- User Authentication
- Product Images
- Export to Excel
- Pagination
- Barcode Scanner
- Sales Dashboard

---

## 👨‍💻 Author

**Shreyas D**

---

## 📌 Assignment Highlights

This project was developed as part of a Full Stack Internship technical assignment.

It demonstrates:

- RESTful API development
- MongoDB data modeling
- React state management
- CRUD operations
- Search and filtering
- Low stock detection
- Clean UI design
- Full-stack application development
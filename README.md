# 📚 Book Store App (MERN CRUD)

A simple full-stack Book Store application built with **Node.js, Express, MongoDB, and Vanilla JavaScript**.
It allows users to **Create, Read, Update, and Delete (CRUD)** books.

---

## 🚀 Features

* 📖 View all books
* 🔍 Search books (UI ready)
* ➕ Add new book
* ✏️ Edit book details
* ❌ Delete books
* 📄 View single book details
* 🎨 Clean responsive UI

---

## 🛠️ Tech Stack

### Frontend

* HTML
* CSS
* JavaScript (Vanilla)

### Backend

* Node.js
* Express.js
* MongoDB
* Mongoose

---

## 📂 Project Structure

```
project/
│
├── frontend/
│   ├── index.html
│   ├── book.html
│   ├── add-book.html
│   ├── edit-book.html
│   ├── style.css
│   └── app.js
│
├── backend/
│   ├── controllers/
│   ├── models/
│   ├── routes/
│   └── server.js
│
└── README.md
```

---

## ⚙️ Installation & Setup

### 1. Clone the repository

```
git clone https://github.com/your-username/book-store.git
cd book-store
```

---

### 2. Install backend dependencies

```
cd backend
npm install
```

---

### 3. Setup environment variables

Create a `.env` file in the backend folder:

```
PORT=5000
MONGO_URI=your_mongodb_connection_string
```

---

### 4. Run the backend server

```
npm run dev
```

Server runs on:

```
http://localhost:5000
```

---

### 5. Run frontend

Just open:

```
index.html
```

Or use Live Server (recommended)

---

## 🔗 API Endpoints

| Method | Endpoint          | Description     |
| ------ | ----------------- | --------------- |
| GET    | `/api/all-books`       | Get all books   |
| GET    | `/api/book/:id`   | Get single book |
| POST   | `/api/create`     | Create book     |
| PUT    | `/api/book/:id`   | Update book     |
| DELETE | `/api/delete/:id` | Delete book     |

---

## 📸 Screens

* Home Page (Book List)
* Add Book Page
* Edit Book Page
* Book Details Page

---

## ⚠️ Notes

* Make sure MongoDB is running
* Ensure correct API URLs in frontend
* Use tools like Postman for API testing

---

## 💡 Future Improvements

* 🔐 Authentication (Admin only)
* 📸 Image upload (Cloudinary)
* 🔍 Real-time search
* 📱 Better mobile UI
* 🌐 Deployment (Render / Vercel)

---

## 👨‍💻 Author

**Jollyp/Peter-Ode**

---

## ⭐ Support

If you like this project, give it a ⭐ on GitHub!

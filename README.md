# 🍬 Sweet Shop Application

## 📖 Project Explanation
The **Sweet Shop Application** is a full-stack E-Commerce platform built using the MERN stack (MongoDB, Express, React, Node.js). It provides a seamless experience for customers to satisfy their sweet cravings and a robust management interface for administrators.

**Key Functionalities:**
* **Customer Portal:** Users can register/login, browse a catalog of sweets, filter items by category and price, manage a shopping cart, and place orders.
* **Admin Dashboard:** Administrators have exclusive access to add new products, edit existing sweet details (price, image, description), and remove items.
* **Smart Inventory:** The application tracks stock levels in real-time. When a customer places an order, the stock quantity is automatically deducted from the database.
* **Secure Authentication:** User data is protected using JSON Web Tokens (JWT) and Bcrypt password hashing.

---

## ⚙️ Setup & Run Instructions

Follow these steps to set up the project locally on your machine.

### Prerequisites
* **Node.js** installed.
* **MongoDB** installed locally or a MongoDB Atlas connection string.

### 1. Backend Setup (Server)
1.  Open your terminal and navigate to the backend folder:
    ```bash
    cd backend
    ```
2.  Install the dependencies:
    ```bash
    npm install
    ```
3.  Create a `.env` file in the `backend` folder and add your credentials:
    ```env
    PORT=5000
    MONGO_URI=mongodb://localhost:27017/sweetshop
    JWT_SECRET=your_secret_key_here
    ```
    *(Note: Replace `MONGO_URI` with your actual local or cloud database URL)*.
4.  Start the server:
    ```bash
    npm start
    ```
    *The backend should now be running on `http://localhost:5000`*

### 2. Frontend Setup (Client)
1.  Open a **new** terminal window and navigate to the frontend folder:
    ```bash
    cd frontend
    ```
2.  Install the dependencies:
    ```bash
    npm install
    ```
3.  Start the React application:
    ```bash
    npm run dev
    ```
    *The application will launch at `http://localhost:5173`*

---

## 📸 Application Screenshots

### 1. Login Page 
A secure entry point featuring a modern design with password visibility toggles.
![Login Page](./screenshots/login.png)

### 2. Dashboard & Filters
The main store view allowing users to search, filter by price/category, and add items to the cart.
![Dashboard](./screenshots/dashboard.png)

### 3. Shopping Cart
A clean interface for reviewing orders and checking out.
![Cart](./screenshots/cart.png)

---

## 🤖 My AI Usage

As part of the development workflow for this project, I utilized AI tools to enhance productivity and debug complex logic.

**1. AI Tools Used:**
* **Google Gemini**

**2. How I Used Them:**
* **UI/UX Design:** I used Gemini to generate the specific Tailwind CSS classes required for the effect seen on the Login and Register pages. This helped in achieving a modern aesthetic quickly.
* **Debugging Backend-Frontend Connection:** I encountered a bug where the Admin role was not being recognized after login. I provided the code to Gemini, which identified that my backend was nesting the `role` inside a `user` object, while my frontend was expecting it at the root level.
* **Complex Filtering Logic:** I used AI to help structure the `Dashboard.jsx` filter logic so that the Search Bar, Category Dropdown, and Price Range selectors all worked together simultaneously without overwriting each other.

**3. Reflection on AI Impact:**
Using AI significantly streamlined the styling process, allowing me to focus more on the business logic (inventory and orders). It also acted as an effective "pair programmer" during debugging sessions, helping me identify data structure mismatches that I might have missed. However, I ensured that I understood every piece of code generated, particularly regarding how `localStorage` and `Context API` handle state, to ensure the application met the assignment's specific requirements.
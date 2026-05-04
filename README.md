# 💧 Quick Landry - Mini Laundry Order Management System

A sleek, minimalistic, and fast Laundry Order Management System. Built with Next.js App Router, Prisma ORM, and SQLite. This project includes an internal API, a dashboard, order management, and secure multi-user authentication, packaged into a highly polished UI.

## 📡 API Documentation & Postman

- **API Documentation**: [API_COLLECTION.md](./API_COLLECTION.md)
- **Postman Collection**: [Quick-Landry.postman_collection.json](./Quick-Landry.postman_collection.json) (Import this into Postman to test all endpoints)

---

## 🚀 Setup Instructions

1. **Install Dependencies**
   ```bash
   npm install
   ```

2. **Initialize Database**
   ```bash
   npx prisma generate
   npx prisma migrate dev --name init
   ```

3. **Run the Development Server**
   ```bash
   npm run dev
   ```
   *The application will be available at [http://localhost:3000](http://localhost:3000)*

4. **Default Credentials** (For testing)
   - You can register a new account on the `/register` page.
   - Example: Username: `admin`, Password: `password123`.

---

## ✨ Features Implemented

- **Premium Landing Page**: A high-conversion landing page with company description and direct links to Login/Register.
- **Authentication & Multi-User**: Secure registration and login system. Each order is linked to the user who created it.
- **Dynamic Dashboard**: Real-time business metrics including revenue in INR, total orders, and status distribution.
- **Order Management**: 
  - Create orders with dynamic garment selection (Shirt, Saree, Suit, etc.).
  - Search orders by customer name, phone, or items.
  - Filter orders by status (Received, Processing, Ready, Delivered).
  - Update order status directly from the list view.
- **Modern UI**: State-of-the-art design using the **Manrope** font, glassmorphism, and responsive layouts.

---

## 🤖 AI Usage Report

This project was built entirely using **Antigravity AI (powered by Gemini 3.5 Flash)** acting as an autonomous software engineer.

### Sample Prompts Used
1. *"Build a Mini Laundry Order Management System with Next.js App Router, Prisma, and SQLite. Focus on a premium Glassmorphism UI."*
2. *"Add a multi-user authentication system where users can register and login, and their orders are saved to the database."*
3. *"Implement a dashboard that shows total revenue and order counts."*
4. *"Create a search and filter system for the order list page."*

### What AI Got Wrong & Fixed
- **Directory Naming**: Initially attempted to use capital letters in the project name which caused issues with `create-next-app`. Fixed by using a lowercase temporary directory and moving files.
- **Prisma v7 Config**: The AI initially used a deprecated `url` property in `datasource`. It self-corrected by using `prisma.config.ts` after reading the error logs.
- **Next.js Middleware**: Navigated the transition from `middleware.ts` to `proxy.ts` in the latest Next.js versions autonomously.

### Improvements Made
- **Responsive Tables**: Ensured the order list looks great on all screen sizes.
- **Clean API Design**: Separated concerns between the frontend and the backend API routes.

---

## ⚖️ Tradeoffs & Future Improvements

### Tradeoffs
- **Plaintext Passwords**: For this assignment, passwords are stored in plaintext for simplicity. In production, `bcrypt` or `argon2` would be used.
- **Local SQLite**: Used for ease of setup. A production app would use PostgreSQL or MySQL.
- **Basic Auth Logic**: Used simple cookie-based session management. A larger app would benefit from `NextAuth.js`.

### What I'd Improve with More Time
- **Receipt Generation**: Generate PDF receipts for customers.
- **SMS Integration**: Notify customers when their laundry is "Ready for Pickup".
- **Advanced Analytics**: Show revenue trends over time using charts (e.g., Recharts).

---

## 📸 UI Screenshots

### Landing Page
![Landing Page](./docs/landing.png)

### Dashboard
![Dashboard](./docs/dashboard.png)

### Order Management
![Order List](./docs/orders.png)

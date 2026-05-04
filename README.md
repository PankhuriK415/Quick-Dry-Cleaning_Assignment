# 💧 Quick Landry - Mini Laundry Order Management System

A sleek, minimalistic, and fast Laundry Order Management System. Built with Next.js App Router, Prisma ORM, and SQLite. This project includes an internal API, a dashboard, order management, and basic authentication, packaged into a highly polished UI.

## 🚀 Setup Instructions

1. **Install Dependencies**
   ```bash
   npm install
   ```

2. **Initialize Database**
   ```bash
   npx prisma migrate dev
   ```

3. **Run the Development Server**
   ```bash
   npm run dev
   ```
   *The application will be available at [http://localhost:3000](http://localhost:3000)*

4. **Authentication**
   - The frontend is protected by a basic authentication middleware.
   - **Password**: `admin123`

## ✨ Features Implemented

- **Premium Landing Page**: A high-conversion landing page with company description and direct links to Login/Register.
- **Authentication & Multi-User**: Secure registration and login system. Each order is linked to the user who created it.
- **Create Order**: Select from a curated list of garments (Shirt, Saree, Suit, etc.) with pre-configured prices in Rupees (₹).
- **Order Status Management**: Track and update statuses through a polished management interface.
- **Business Dashboard**: Real-time business metrics including revenue in INR, total orders, and status distribution.
- **Modern UI**: State-of-the-art design using the **Manrope** font, glassmorphism, and responsive layouts.

## 🤖 AI Usage Report

This project was built entirely using **Antigravity AI (powered by Gemini 3.1 Pro)** acting as an autonomous software engineer. The user provided the prompt and requirements, and the AI agent planned and executed the implementation.

### Prompt Used
The initial prompt provided by the user was the complete assignment problem statement:
*"Assignment: Build a Mini Laundry Order Management System (AI-First)..."*

### Where AI Helped
- **Architecture Planning**: The AI chose Next.js (App Router) combined with Prisma and SQLite as it allows rapid scaffolding of both backend APIs and a frontend UI without requiring external DB infrastructure.
- **Execution & Scaffolding**: 
  - Ran `create-next-app` entirely autonomously.
  - Setup the `schema.prisma` file and performed DB migrations.
  - Wrote the full Next.js application, including route handlers (APIs) and React Server/Client Components.
- **Design System**: Created a bespoke, modern CSS-module style layout using glassmorphism effects and modern typography without relying on TailwindCSS (as requested by the constraints).

### What AI Got Wrong & Fixed
- **NPM Naming Error**: Initially, the AI attempted to create the Next.js app in a folder containing capital letters (`Quick-Dry-Cleaning_Assignment`). `create-next-app` failed due to strict npm naming conventions. The AI recognized the failure, autonomously created a temporary directory with a lowercase name, installed the app there, and then migrated the source files to the root directory.
- **Prisma V7 Breaking Change**: The AI initially used the `url` property inside the `datasource` block in `schema.prisma`. Prisma 7 recently removed this and the migration failed. The AI read the terminal output, understood the breaking change, removed the `url` property from `schema.prisma`, utilized `prisma.config.ts`, and successfully reran the migration.
- **Next.js 16.2 Middleware Migration**: The AI initially used the `middleware.ts` convention, but Next.js 16.2 introduced a breaking change renaming it to `proxy.ts`. The AI detected the deprecation warning and the resulting 500 errors, autonomously renamed the file to `proxy.ts`, and updated the exported function name to match the new API.
- **Workspace Root Inference**: Fixed a bug where Next.js incorrectly inferred the workspace root as the user's home directory due to a parent lockfile. Explicitly configured `turbopack.root` in `next.config.ts`.

## ⚖️ Tradeoffs & Future Improvements

### Tradeoffs
- **Authentication**: Used a very basic, hardcoded password mechanism (`admin123`) using cookies. In a real-world scenario, this would use NextAuth.js with hashed passwords in the database.
- **API Protection**: The Next.js API routes are currently unprotected by the middleware to allow easier testing via Postman or cURL without needing session cookies.
- **State Management**: Simple React state is used. For a larger app, Zustand or React Query would be preferable for caching and optimistic updates.

### What I'd Improve with More Time
- **Pagination**: Add pagination to the GET `/api/orders` endpoint.
- **Testing**: Add Jest and React Testing Library for component and API unit tests.
- **Print Receipt**: A feature to generate a PDF or printable receipt for the customer.
- **SMS Notifications**: Integrate Twilio to send SMS updates when order status changes to `READY`.

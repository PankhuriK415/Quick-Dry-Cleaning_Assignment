# 📡 Quick Landry API Collection

This document details the internal API endpoints available in the Quick Landry Management System. These can be tested using Postman, Insomnia, or `curl`.

---

## 🔐 Authentication

Most endpoints require a session cookie (`auth-token`). For manual testing, you can register/login via the UI first, or use the registration endpoint.

### 1. Register a User
**Endpoint:** `POST /api/register`

**Body (JSON):**
```json
{
  "username": "admin",
  "password": "password123",
  "name": "Admin User"
}
```

### 2. Login
**Endpoint:** `POST /api/login`

**Body (JSON):**
```json
{
  "username": "admin",
  "password": "password123"
}
```

---

## 🧺 Orders API

### 3. Create an Order
**Endpoint:** `POST /api/orders`
**Auth Required:** Yes

**Body (JSON):**
```json
{
  "customerName": "John Doe",
  "customerPhone": "1234567890",
  "items": [
    {
      "garmentType": "Shirt",
      "quantity": 2,
      "pricePerItem": 150
    },
    {
      "garmentType": "Suit",
      "quantity": 1,
      "pricePerItem": 800
    }
  ]
}
```

### 4. Get All Orders (with filters)
**Endpoint:** `GET /api/orders`
**Auth Required:** Yes

**Query Parameters:**
- `status`: Filter by status (`RECEIVED`, `PROCESSING`, `READY`, `DELIVERED`)
- `search`: Search by customer name, phone, or garment type.

**Example:** `/api/orders?status=READY&search=John`

### 5. Update Order Status
**Endpoint:** `PUT /api/orders/[orderId]`
**Auth Required:** Yes

**Body (JSON):**
```json
{
  "status": "READY"
}
```

---

## 📊 Dashboard API

### 6. Get Business Metrics
**Endpoint:** `GET /api/dashboard`
**Auth Required:** Yes

**Response (JSON):**
```json
{
  "totalOrders": 15,
  "totalRevenue": 4500,
  "statusCounts": {
    "RECEIVED": 5,
    "PROCESSING": 3,
    "READY": 4,
    "DELIVERED": 3
  }
}
```

---

## 🚀 Postman Import
To import these into Postman:
1. Create a new Collection named "Quick Landry".
2. Add a request for each of the above.
3. Ensure "Follow Redirects" is on.
4. If testing locally, use `http://localhost:3000` as the base URL.

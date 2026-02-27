# Food-Del - Online Food Delivery Application 🍕

A full-stack online food delivery application built with a professional administration system, supporting Vietnamese localization and featuring a modern user interface.

## 🚀 Key Features

### User (Frontend)

- **Search & Filter**: Search for food items by name and filter by categories such as Salad, Rolls, Deserts, Sandwich, Cake, Pure Veg, Pasta, and Noodles.
- **Cart & Ordering**: Manage shopping cart, calculate totals, and place orders seamlessly.
- **User Account**: View personal information, update profile (Name, Phone Number, Address), and change password.
- **Toast Notifications**: Interactive feedback using Toast notifications instead of default browser dialogs.
- **Localization**: The entire UI is localized to Vietnamese for a better local user experience.

### Admin Panel

- **Product Management**: Add new food items with images and categories, view the product list, and remove items.
- **Order Management**: Track order status and update it (Processing, Out for delivery, Delivered, etc.).
- **User Management**: View the list of registered users and their basic information.

## 🛠️ Technology Stack

- **Frontend**: React.js, Vite, Axios, React-Toastify, React Router DOM.
- **Backend**: Node.js, Express.js, JWT (JSON Web Token), Multer (File/Image management).
- **Database**: MongoDB (Mongoose).
- **Typography**: "Poppins" Google Font.

## 📦 Installation Guide

### System Requirements

- Node.js installed.
- MongoDB Atlas account or local MongoDB instance.

### 1. Backend Configuration

Navigate to the `backend` directory:

```bash
cd backend
npm install
```

Create a `.env` file in the `backend` folder and add the following environment variables:

```env
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret
```

Start the server:

```bash
npm run server
```

### 2. Frontend Configuration

Navigate to the `frontend` directory:

```bash
cd frontend
npm install
```

Run the application:

```bash
npm run dev
```

## 📂 Directory Structure

- `backend/`: Server-side code, API routes, models, controllers, and database configurations.
- `frontend/`: React application code, components, pages, and assets.

## 🇻🇳 Localization

The project features comprehensive Vietnamese localization for a tailored user experience.

---

Developed by [Your Name or Team Name]

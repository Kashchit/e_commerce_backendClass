# Simple E-commerce Application

A complete full-stack e-commerce web application built with Node.js, Express, MongoDB, React, and TailwindCSS.

## 🚀 Features

### Backend (Node.js + Express + MongoDB)
- **Authentication**: JWT-based authentication with bcrypt password hashing
- **User Management**: User registration, login, and role-based access (user/admin)
- **Product Management**: CRUD operations for products (admin only)
- **Shopping Cart**: Add, remove, and update cart items
- **Order Management**: Checkout functionality and order history
- **Database**: MongoDB with Mongoose ODM

### Frontend (React + Vite + TailwindCSS)
- **Responsive Design**: Mobile-first design with TailwindCSS
- **Authentication**: Login/signup forms with protected routes
- **Product Catalog**: Display products with add to cart functionality
- **Shopping Cart**: View cart, update quantities, and checkout
- **Admin Panel**: Product management interface for admins
- **Modern UI**: Clean, minimal design with React Icons

## 📁 Project Structure

```
backend_/
├── backend/                 # Node.js API server
│   ├── models/             # MongoDB models
│   │   ├── User.js
│   │   ├── Product.js
│   │   ├── Cart.js
│   │   └── Order.js
│   ├── routes/             # API routes
│   │   ├── auth.js
│   │   ├── products.js
│   │   ├── cart.js
│   │   └── orders.js
│   ├── middleware/         # Custom middleware
│   │   ├── authMiddleware.js
│   │   └── adminMiddleware.js
│   ├── package.json
│   └── server.js
└── frontend/               # React application
    ├── src/
    │   ├── components/     # Reusable components
    │   ├── pages/          # Page components
    │   ├── contexts/       # React contexts
    │   └── App.jsx
    ├── package.json
    └── tailwind.config.js
```

## 🛠️ Tech Stack

### Backend
- **Node.js** - Runtime environment
- **Express.js** - Web framework
- **MongoDB** - Database
- **Mongoose** - ODM for MongoDB
- **JWT** - Authentication tokens
- **bcrypt** - Password hashing
- **CORS** - Cross-origin resource sharing

### Frontend
- **React** - UI library
- **Vite** - Build tool and dev server
- **TailwindCSS** - CSS framework
- **React Router** - Client-side routing
- **Axios** - HTTP client
- **React Icons** - Icon library

## 🚀 Getting Started

### Prerequisites
- Node.js (v20.12.0 or higher)
- MongoDB Atlas account (or local MongoDB)

### Backend Setup

1. Navigate to the backend directory:
```bash
cd backend
```

2. Install dependencies:
```bash
npm install
```

3. Create a `.env` file in the backend directory:
```env
MONGO_URI=mongodb+srv://thapakashchitbikram_db_user:@bc123@cluster0.foexxgn.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0
JWT_SECRET=your_jwt_secret_key_here
PORT=5000
```

4. Start the server:
```bash
npm start
# or for development
npm run dev
```

The backend server will run on `http://localhost:5001`

### Frontend Setup

1. Navigate to the frontend directory:
```bash
cd frontend
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

The frontend will run on `http://localhost:5174` (or 5173 if available)

## 📋 API Endpoints

### Authentication
- `POST /api/auth/signup` - User registration
- `POST /api/auth/login` - User login
- `GET /api/auth/me` - Get current user

### Products
- `GET /api/products` - Get all products
- `GET /api/products/:id` - Get single product
- `POST /api/products` - Create product (admin only)
- `PUT /api/products/:id` - Update product (admin only)
- `DELETE /api/products/:id` - Delete product (admin only)

### Cart
- `GET /api/cart` - Get user's cart
- `POST /api/cart/add` - Add product to cart
- `POST /api/cart/remove` - Remove product from cart
- `PUT /api/cart/update` - Update product quantity

### Orders
- `POST /api/orders/checkout` - Create order from cart
- `GET /api/orders/myorders` - Get user's orders
- `GET /api/orders/:id` - Get single order

## 🎯 Usage

1. **User Registration/Login**: Create an account or login to access the application
2. **Browse Products**: View all available products on the homepage
3. **Add to Cart**: Click "Add to Cart" on any product
4. **Manage Cart**: View cart, update quantities, or remove items
5. **Checkout**: Complete your purchase to create an order
6. **Admin Panel**: Admins can manage products (add, edit, delete)

## 🔐 Authentication

- JWT tokens are stored in localStorage
- Protected routes require authentication
- Admin routes require admin role
- Tokens expire after 7 days

## 🎨 UI Features

- **Responsive Design**: Works on desktop, tablet, and mobile
- **Loading States**: Spinners and disabled states during API calls
- **Error Handling**: User-friendly error messages
- **Form Validation**: Client-side validation for forms
- **Modern Icons**: React Icons for better UX

## 🚀 Deployment

### Backend Deployment
1. Deploy to platforms like Heroku, Railway, or DigitalOcean
2. Set environment variables in your hosting platform
3. Ensure MongoDB Atlas connection is configured

### Frontend Deployment
1. Build the production version: `npm run build`
2. Deploy to platforms like Vercel, Netlify, or GitHub Pages
3. Update API URLs to point to your deployed backend

## 📝 Notes

- The application uses MongoDB Atlas for the database
- All API calls include proper error handling
- The frontend is configured to work with the backend on localhost:5001
- Admin users can be created by manually updating the database or through the signup process

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## 📄 License

This project is open source and available under the MIT License.
# e_commerce_backendClass


# LuxeLane — Full-Stack E-Commerce Website

LuxeLane is a modern fashion e-commerce portfolio project built with React, Node.js, Express.js and PostgreSQL.

## Features

- Responsive fashion storefront
- Dynamic product catalogue
- Product details and category browsing
- Customer registration and login
- JWT-based authentication
- Secure password hashing
- Email-based password recovery
- Customer profile and logout
- Persistent shopping cart
- Customer-specific wishlist
- Secure checkout
- Cash on Delivery
- Simulated card payments
- Order history
- Order tracking
- Automatic inventory deduction
- Server-side stock and price validation
- API rate limiting and security headers

## Technology Stack

### Frontend
- React
- Vite
- React Router
- Context API
- Lucide React
- CSS

### Backend
- Node.js
- Express.js
- PostgreSQL
- JWT
- Bcrypt.js
- Nodemailer
- Helmet
- Express Rate Limit
- Validator.js

## Database

The PostgreSQL database contains seven relational tables:

- users
- products
- cart_items
- wishlist_items
- orders
- order_items
- password_reset_tokens

## Installation

### Frontend

```bash
npm install
npm run dev
```

### Backend

```bash
cd backend
npm install
```

Create a PostgreSQL database named luxelane_db.

Import schema.sql followed by seed.sql using PostgreSQL psql.

Create a .env file using .env.example as a reference.

Configure database credentials, JWT secret and email settings.

```bash
npm run dev
```

## Local Development

Frontend: http://localhost:5173

Backend: http://localhost:5000

## Security

- JWT-protected customer APIs
- Bcrypt password hashing
- Hashed password reset tokens
- Password reset expiration
- Parameterized SQL queries
- API rate limiting
- Helmet security middleware
- Customer data isolation
- Public product modification restrictions
- Transaction-based order placement

## Testing

- Product CRUD testing
- Authentication testing
- Shopping cart testing
- Wishlist testing
- Order management testing
- Customer data isolation testing
- 11 security API checks passed
- 15 advanced API checks passed
- Successful frontend production build

## Project Scope

LuxeLane is a portfolio demonstration project.
Payments are simulated and no real transactions
are processed. Live courier tracking and an admin
dashboard are outside the current project scope.

## Developer

Built as a full-stack software development
portfolio project.

# Flutter Training Backend

A comprehensive mock backend server built with **Express.js** and **TypeScript**, featuring both **REST APIs** with Swagger documentation and a **GraphQL server** for Flutter training purposes.

## 🚀 Features

- ✅ **REST APIs** with full CRUD operations
- ✅ **GraphQL Server** with queries and mutations
- ✅ **Swagger/OpenAPI Documentation**
- ✅ **Mock Data** for Users, Products, and Posts
- ✅ **TypeScript** for type safety
- ✅ **CORS** enabled for cross-origin requests
- ✅ **Request Validation** using express-validator

## 📋 Prerequisites

- Node.js (v16 or higher)
- npm or yarn

## 🛠️ Installation

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Create environment file:**
   ```bash
   cp .env.example .env
   ```

## 🏃 Running the Server

### Development Mode
```bash
npm run dev
```

### Production Mode
```bash
npm run build
npm start
```

The server will start on `http://localhost:3000`

## 📚 API Documentation

### REST APIs

All REST endpoints are available under `/apis`:

#### Users
- `GET /apis/users` - Get all users
- `GET /apis/users/:id` - Get user by ID
- `POST /apis/users` - Create a new user
- `PUT /apis/users/:id` - Update user
- `DELETE /apis/users/:id` - Delete user

#### Products
- `GET /apis/products` - Get all products
- `GET /apis/products?category=Electronics` - Filter by category
- `GET /apis/products?search=phone` - Search products
- `GET /apis/products/:id` - Get product by ID
- `POST /apis/products` - Create a new product
- `PUT /apis/products/:id` - Update product
- `DELETE /apis/products/:id` - Delete product

#### Posts
- `GET /apis/posts` - Get all posts
- `GET /apis/posts?authorId=<id>` - Filter by author
- `GET /apis/posts?published=true` - Get published posts
- `GET /apis/posts/:id` - Get post by ID
- `POST /apis/posts` - Create a new post
- `PUT /apis/posts/:id` - Update post
- `DELETE /apis/posts/:id` - Delete post

### Swagger Documentation

Interactive API documentation is available at:
```
http://localhost:3000/apis/docs
```

### GraphQL

GraphQL playground is available at:
```
http://localhost:3000/graphql
```

#### Sample Queries

**Get all users:**
```graphql
query {
  users {
    id
    name
    email
    role
  }
}
```

**Get products by category:**
```graphql
query {
  productsByCategory(category: "Electronics") {
    id
    name
    price
    stock
  }
}
```

**Create a new user:**
```graphql
mutation {
  createUser(input: {
    name: "John Doe"
    email: "john@example.com"
    age: 30
    role: "user"
  }) {
    id
    name
    email
  }
}
```

**Get posts by author:**
```graphql
query {
  postsByAuthor(authorId: "author-id-here") {
    id
    title
    content
    published
  }
}
```

## 📦 Project Structure

```
backend/
├── src/
│   ├── controllers/       # Request handlers
│   ├── data/             # Mock data
│   ├── graphql/          # GraphQL schema and resolvers
│   ├── models/           # TypeScript interfaces
│   ├── routes/           # Express routes
│   ├── services/         # Business logic
│   ├── swagger/          # Swagger configuration
│   ├── app.ts            # Express app setup
│   └── index.ts          # Server entry point
├── package.json
├── tsconfig.json
└── README.md
```

## 🔧 Available Scripts

- `npm run dev` - Start development server with hot reload
- `npm run build` - Build for production
- `npm start` - Start production server
- `npm run lint` - Run ESLint
- `npm run format` - Format code with Prettier

## 🌐 Endpoints Overview

| Endpoint | Type | Description |
|----------|------|-------------|
| `/` | GET | API information |
| `/apis/*` | REST | REST API endpoints |
| `/apis/docs` | GET | Swagger documentation |
| `/graphql` | POST | GraphQL endpoint |

## 📝 Example Requests

### REST API (cURL)

**Get all users:**
```bash
curl http://localhost:3000/apis/users
```

**Create a product:**
```bash
curl -X POST http://localhost:3000/apis/products \
  -H "Content-Type: application/json" \
  -d '{
    "name": "New Product",
    "description": "Product description",
    "price": 99.99,
    "category": "Electronics",
    "stock": 50
  }'
```

### GraphQL (cURL)

```bash
curl -X POST http://localhost:3000/graphql \
  -H "Content-Type: application/json" \
  -d '{
    "query": "{ users { id name email } }"
  }'
```

## 🎯 Use Cases for Flutter Training

This backend is perfect for:
- Learning HTTP requests in Flutter
- Practicing state management with API data
- Building CRUD applications
- Exploring GraphQL in Flutter
- Testing pagination and filtering
- Implementing search functionality
- Working with forms and validation

## 📄 License

MIT

## 🤝 Support

For issues or questions, please open an issue in the repository.

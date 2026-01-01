export const typeDefs = `#graphql
  type User {
    id: ID!
    name: String!
    email: String!
    age: Int!
    avatar: String
    role: String!
    isActive: Boolean!
    createdAt: String!
    updatedAt: String!
  }

  type Product {
    id: ID!
    name: String!
    description: String!
    price: Float!
    category: String!
    imageUrl: String
    stock: Int!
    rating: Float!
    createdAt: String!
    updatedAt: String!
  }

  type Post {
    id: ID!
    title: String!
    content: String!
    authorId: ID!
    authorName: String!
    tags: [String!]!
    published: Boolean!
    views: Int!
    createdAt: String!
    updatedAt: String!
  }

  input CreateUserInput {
    name: String!
    email: String!
    age: Int!
    avatar: String
    role: String
  }

  input UpdateUserInput {
    name: String
    email: String
    age: Int
    avatar: String
    role: String
    isActive: Boolean
  }

  input CreateProductInput {
    name: String!
    description: String!
    price: Float!
    category: String!
    imageUrl: String
    stock: Int!
  }

  input UpdateProductInput {
    name: String
    description: String
    price: Float
    category: String
    imageUrl: String
    stock: Int
    rating: Float
  }

  input CreatePostInput {
    title: String!
    content: String!
    authorId: ID!
    tags: [String!]
    published: Boolean
  }

  input UpdatePostInput {
    title: String
    content: String
    tags: [String!]
    published: Boolean
  }

  type Query {
    # User queries
    users: [User!]!
    user(id: ID!): User
    userByEmail(email: String!): User

    # Product queries
    products: [Product!]!
    product(id: ID!): Product
    productsByCategory(category: String!): [Product!]!
    searchProducts(query: String!): [Product!]!

    # Post queries
    posts: [Post!]!
    post(id: ID!): Post
    postsByAuthor(authorId: ID!): [Post!]!
    publishedPosts: [Post!]!
  }

  type Mutation {
    # User mutations
    createUser(input: CreateUserInput!): User!
    updateUser(id: ID!, input: UpdateUserInput!): User
    deleteUser(id: ID!): Boolean!

    # Product mutations
    createProduct(input: CreateProductInput!): Product!
    updateProduct(id: ID!, input: UpdateProductInput!): Product
    deleteProduct(id: ID!): Boolean!

    # Post mutations
    createPost(input: CreatePostInput!): Post
    updatePost(id: ID!, input: UpdatePostInput!): Post
    deletePost(id: ID!): Boolean!
  }
`;

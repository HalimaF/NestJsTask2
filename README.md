# NestJS Products API

A comprehensive RESTful API built with NestJS and TypeORM for managing products and users. This project demonstrates modern backend development practices with proper architecture, validation, and database relationships.

## 🚀 Features

- **Product Management**: Full CRUD operations with filtering by category and user
- **User Management**: Registration, authentication, and profile management
- **Database Integration**: MySQL with TypeORM and proper entity relationships
- **Input Validation**: Comprehensive validation using class-validator
- **Security**: Password hashing with bcrypt
- **Error Handling**: Proper HTTP status codes and error responses
- **Code Quality**: ESLint and Prettier configuration

## 🛠 Getting Started

### Prerequisites

- Node.js (v18 or higher)
- MySQL database server
- npm package manager

### Installation

1. **Clone or download the project**
   ```bash
   # Navigate to project directory
   cd task2_nestjs
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Environment Configuration**
   Create a `.env` file in the root directory:
   ```env
   DB_HOST=localhost
   DB_PORT=3306
   DB_USERNAME=root
   DB_PASSWORD=your_mysql_password
   DB_DATABASE=products_db
   ```

4. **Database Setup**

   **Option A: Using MySQL (Recommended)**
   - Install and start MySQL on your system
   - Create the database and tables using the queries below:
   
   ```sql
   -- Create the database
   CREATE DATABASE products_db;
   
   -- Use the database
   USE products_db;
   
   -- Create users table
   CREATE TABLE `user` (
       `id` INT AUTO_INCREMENT PRIMARY KEY,
       `name` VARCHAR(255) NOT NULL,
       `email` VARCHAR(255) UNIQUE NOT NULL,
       `password` VARCHAR(255) NOT NULL,
       `createdAt` TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
       `updatedAt` TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
   );
   
   -- Create products table
   CREATE TABLE `product` (
       `id` INT AUTO_INCREMENT PRIMARY KEY,
       `name` VARCHAR(255) NOT NULL,
       `brand` VARCHAR(255) NOT NULL,
       `category` VARCHAR(255) NOT NULL,
       `price` DECIMAL(10,2) NOT NULL,
       `description` TEXT,
       `inStock` BOOLEAN DEFAULT TRUE,
       `stockQuantity` INT DEFAULT 0,
       `userId` INT NOT NULL,
       `createdAt` TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
       `updatedAt` TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
       FOREIGN KEY (`userId`) REFERENCES `user`(`id`) ON DELETE CASCADE
   );
   ```
   
   **Optional: Insert Sample Data**
   ```sql
   -- Insert sample users (password is 'password123' hashed)
   INSERT INTO `user` (`name`, `email`, `password`) VALUES 
   ('John Doe', 'john@example.com', '$2b$10$6ZcKZfFNwdv5YFKjBqFoC.jDm.3o7tGZw8K5zV5yUhZcUYT5hQ8bG'),
   ('Jane Smith', 'jane@example.com', '$2b$10$6ZcKZfFNwdv5YFKjBqFoC.jDm.3o7tGZw8K5zV5yUhZcUYT5hQ8bG');
   
   -- Insert sample products
   INSERT INTO `product` (`name`, `brand`, `category`, `price`, `description`, `inStock`, `stockQuantity`, `userId`) VALUES 
   ('iPhone 15', 'Apple', 'Electronics', 999.99, 'Latest iPhone with advanced features', TRUE, 50, 1),
   ('MacBook Pro', 'Apple', 'Electronics', 1999.99, 'High-performance laptop for professionals', TRUE, 25, 1),
   ('Samsung Galaxy S24', 'Samsung', 'Electronics', 899.99, 'Android smartphone with excellent camera', TRUE, 30, 2),
   ('Nike Air Max', 'Nike', 'Footwear', 129.99, 'Comfortable running shoes', TRUE, 100, 2);
   ```
   
   **Option B: Let TypeORM create tables automatically**
   - Just create the database: `CREATE DATABASE products_db;`
   - TypeORM will automatically create the tables when you start the application
   
   **Option C: Using SQLite (For testing/development)**
   - Update `src/app.module.ts` to use SQLite instead:
   ```typescript
   TypeOrmModule.forRoot({
     type: 'sqlite',
     database: 'products.db',
     entities: [Product, User],
     synchronize: true,
   }),
   ```

5. Start the development server:
```bash
npm run start:dev
```

The API will be available at `http://localhost:3000`

**Note**: If you don't have PostgreSQL installed and want to run the project immediately, you can modify the database configuration to use SQLite as shown in Option B above.

## API Endpoints

### Users
- `POST /users/register` - Register a new user
- `POST /users/login` - Login user
- `GET /users` - Get all users
- `GET /users/:id` - Get user by ID
- `PATCH /users/:id` - Update user
- `DELETE /users/:id` - Delete user

### Products
- `POST /products` - Create a new product
- `GET /products` - Get all products
- `GET /products?category=electronics` - Get products by category
- `GET /products?userId=1` - Get products by user
- `GET /products/:id` - Get product by ID
- `PATCH /products/:id` - Update product
- `DELETE /products/:id` - Delete product

## Data Models

### User
- `id`: Primary key
- `name`: User's full name
- `email`: Unique email address
- `password`: Hashed password
- `createdAt`: Timestamp
- `updatedAt`: Timestamp

### Product
- `id`: Primary key
- `name`: Product name
- `brand`: Product brand
- `category`: Product category
- `price`: Product price
- `description`: Product description (optional)
- `inStock`: Availability status
- `stockQuantity`: Quantity in stock
- `userId`: Foreign key to User
- `createdAt`: Timestamp
- `updatedAt`: Timestamp

## Development Commands

- `npm run start` - Start the application
- `npm run start:dev` - Start in development mode with hot reload
- `npm run start:debug` - Start in debug mode
- `npm run build` - Build the application
- `npm run test` - Run tests
- `npm run lint` - Run linting

## Project Structure

```
src/
├── products/
│   ├── dto/
│   │   ├── create-product.dto.ts
│   │   └── update-product.dto.ts
│   ├── entities/
│   │   └── product.entity.ts
│   ├── products.controller.ts
│   ├── products.service.ts
│   └── products.module.ts
├── users/
│   ├── dto/
│   │   ├── create-user.dto.ts
│   │   ├── update-user.dto.ts
│   │   └── login-user.dto.ts
│   ├── entities/
│   │   └── user.entity.ts
│   ├── users.controller.ts
│   ├── users.service.ts
│   └── users.module.ts
├── app.controller.ts
├── app.service.ts
├── app.module.ts
└── main.ts
```

## Sample API Calls

### Register a User
```bash
curl -X POST http://localhost:3000/users/register \
  -H "Content-Type: application/json" \
  -d '{"name":"John Doe","email":"john@example.com","password":"password123"}'
```

### Create a Product
```bash
curl -X POST http://localhost:3000/products \
  -H "Content-Type: application/json" \
  -d '{"name":"iPhone 15","brand":"Apple","category":"Electronics","price":999.99,"description":"Latest iPhone","userId":1}'
```

## License

This project is licensed under the UNLICENSED License.

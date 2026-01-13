# Express MongoDB Store API

A RESTful API for managing products and store operations built with Express.js and MongoDB.

## Features

- Product management (CRUD operations)
- Advanced filtering and sorting
- Search functionality
- MongoDB database integration
- RESTful API endpoints

## Tech Stack

- **Node.js** - JavaScript runtime
- **Express.js** - Web framework
- **MongoDB** - Database
- **Mongoose** - ODM for MongoDB

## Getting Started

### Prerequisites

- Node.js (v14 or higher)
- MongoDB
- npm or yarn

### Installation

1. Clone the repository
```bash
git clone <repository-url>
cd express-mongo-store-api
```

2. Install dependencies
```bash
npm install
```

3. Create `.env` file in the root directory
```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
```

4. Start the server
```bash
npm start
```

For development with auto-reload:
```bash
npm run dev
```

## API Endpoints

### Products
- `GET /api/v1/products` - Get all products (with filtering, sorting, pagination)
- `POST /api/v1/products` - Create a new product
- `GET /api/v1/products/:id` - Get a specific product
- `PATCH /api/v1/products/:id` - Update a product
- `DELETE /api/v1/products/:id` - Delete a product

### Query Parameters
- `name` - Filter by product name
- `featured` - Filter by featured status (true/false)
- `company` - Filter by company name
- `sort` - Sort results (e.g., `sort=name,-price`)
- `fields` - Select specific fields (e.g., `fields=name,price`)
- `numericFilters` - Numeric filtering (e.g., `price>30,rating>=4`)
- `page` - Page number for pagination
- `limit` - Number of items per page

## License

MIT

# Todo Backend App

A RESTful API backend for a Todo application built with Node.js, Express, and MongoDB.

## Overview

This project provides a complete backend API for managing todos with full CRUD operations. It features a clean architecture with separated concerns using MVC pattern (Models, Controllers, Routes) and uses MongoDB as the database with Mongoose ODM.

## Features

- **RESTful API** for todo management
- **CORS enabled** for cross-origin requests
- **MongoDB integration** using Mongoose
- **Environment variable configuration** using dotenv
- **Hot-reloading development** server with Nodemon
- **Clean code structure** following MVC architecture

## Tech Stack

- **Runtime:** Node.js
- **Framework:** Express.js v5.2.1
- **Database:** MongoDB with Mongoose v9.6.2
- **Middleware:** CORS v2.8.6
- **Configuration:** dotenv v17.4.2
- **Development:** Nodemon v3.1.14

## Project Structure

```
TodoBackendApp/
├── config/
│   └── db.js              # MongoDB connection configuration
├── controllers/
│   └── todo.controller.js # Todo business logic
├── models/
│   └── todo.models.js     # Todo data schema
├── routes/
│   └── todo.routes.js     # API route definitions
├── server.js              # Express server setup
├── package.json           # Project dependencies
├── .env                   # Environment variables (create this)
└── README.md             # This file
```

## Installation

### Prerequisites

- Node.js (v14 or higher)
- npm or yarn
- MongoDB Atlas account or local MongoDB installation

### Steps

1. **Clone or navigate to the project directory:**
   ```bash
   cd TodoBackendApp
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Create a `.env` file in the project root:**
   ```bash
   touch .env
   ```

4. **Add the following environment variables to `.env`:**
   ```
   MONGO_URI=your_mongodb_connection_string
   PORT=3000
   ```

   **Example MongoDB Atlas URI:**
   ```
   MONGO_URI=mongodb+srv://username:password@cluster.mongodb.net/todoapp?retryWrites=true&w=majority
   ```

## Running the Application

### Development Mode (with auto-reload)

```bash
npm run dev
```

The server will start on `http://localhost:3000` (or the port specified in `.env`)

### Production Mode

```bash
node server.js
```

## API Endpoints

All endpoints are prefixed with `/api/todos`

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/todos` | Get all todos |
| GET | `/api/todos/:id` | Get a specific todo |
| POST | `/api/todos` | Create a new todo |
| PUT | `/api/todos/:id` | Update a todo |
| DELETE | `/api/todos/:id` | Delete a todo |

### Example Requests

**Create a todo:**
```bash
curl -X POST http://localhost:3000/api/todos \
  -H "Content-Type: application/json" \
  -d '{"title": "Learn Node.js", "description": "Complete Node.js course", "completed": false}'
```

**Get all todos:**
```bash
curl http://localhost:3000/api/todos
```

**Update a todo:**
```bash
curl -X PUT http://localhost:3000/api/todos/{id} \
  -H "Content-Type: application/json" \
  -d '{"completed": true}'
```

## Environment Variables

| Variable | Description | Required |
|----------|-------------|----------|
| `MONGO_URI` | MongoDB connection string | Yes |
| `PORT` | Server port (default: 3000) | No |

## Database Connection

The application automatically connects to MongoDB on startup. Connection logs are displayed in the console:
- Success: `"Mongo db connect successfully"`
- Error: `"Error in db connection"` (server will exit)

## Development

### Adding Features

1. **Create a new model** in `models/` for your data schema
2. **Create a controller** in `controllers/` for business logic
3. **Add routes** in `routes/` to expose API endpoints
4. **Import routes** in `server.js` to register them

### Code Style

- Use ES6+ modules
- Use async/await for asynchronous operations
- Follow RESTful API conventions

## Troubleshooting

### MongoDB Connection Issues

- Verify `MONGO_URI` is correct in `.env`
- Check MongoDB service is running
- Ensure IP whitelist includes your machine (for MongoDB Atlas)

### Port Already in Use

- Change the `PORT` in `.env` to an available port
- Or kill the process using the current port

### Dependencies Not Installed

```bash
npm install
npm install --save-dev nodemon
```

## Future Enhancements

- [ ] User authentication and authorization
- [ ] Input validation and error handling
- [ ] API documentation (Swagger/OpenAPI)
- [ ] Unit and integration tests
- [ ] Rate limiting
- [ ] Logging system

## Contributing

Feel free to fork, modify, and improve this project!

## License

ISC

## Support

For issues or questions, check the console logs and verify your `.env` configuration.

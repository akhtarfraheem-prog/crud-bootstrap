# CRUD Application

A full-stack CRUD (Create, Read, Update, Delete) application built with React, Node.js, Express, MongoDB, and Bootstrap following industry-standard architecture patterns.

> 📖 **Documentation:**
> - [README.md](README.md) - Main documentation (you are here)
> - [ARCHITECTURE.md](ARCHITECTURE.md) - Detailed architecture documentation and diagrams
> - [DEVELOPER_GUIDE.md](DEVELOPER_GUIDE.md) - Quick reference for developers
> - [CONTRIBUTING.md](CONTRIBUTING.md) - Development guidelines and standards
> - [CHANGELOG.md](CHANGELOG.md) - Version history and changes

## Features

- ✨ Create, Read, Update, and Delete items
- 🎨 Beautiful UI with Bootstrap 5
- ⚡ Real-time updates
- 📱 Responsive design
- 🔄 RESTful API
- 🏗️ MVC Architecture Pattern (Backend)
- 🎯 Modern React Architecture (Frontend)
- ✅ Form validation and error handling
- 🔌 Service layer for API calls
- 🪝 Custom React hooks
- 📦 Reusable components
- 🎭 PropTypes validation
- 🌐 Environment-based configuration

## Tech Stack

### Frontend
- React 18
- Bootstrap 5
- Axios
- React Hooks
- PropTypes
- Modern React Architecture (Custom Hooks, Services, Utilities)

### Backend
- Node.js
- Express
- MongoDB
- Mongoose
- MVC Architecture Pattern

## Project Structure

```
crud-part-one/
├── backend/
│   ├── config/
│   │   └── db.js
│   ├── controllers/
│   │   └── itemController.js
│   ├── models/
│   │   └── Item.js
│   ├── routes/
│   │   └── items.js
│   ├── .env
│   ├── package.json
│   └── server.js
└── frontend/
    ├── public/
    │   └── index.html
    ├── src/
    │   ├── api/
    │   │   └── apiClient.js
    │   ├── components/
    │   │   ├── common/
    │   │   │   ├── Alert.js
    │   │   │   ├── EmptyState.js
    │   │   │   ├── Spinner.js
    │   │   │   └── index.js
    │   │   ├── ItemCard.js
    │   │   ├── ItemForm.js
    │   │   ├── ItemList.js
    │   │   └── index.js
    │   ├── constants/
    │   │   └── index.js
    │   ├── hooks/
    │   │   ├── useForm.js
    │   │   ├── useItems.js
    │   │   └── index.js
    │   ├── services/
    │   │   └── itemService.js
    │   ├── utils/
    │   │   ├── helpers.js
    │   │   ├── validators.js
    │   │   └── index.js
    │   ├── App.css
    │   ├── App.js
    │   ├── index.css
    │   └── index.js
    ├── .env.example
    └── package.json
```

## MVC Architecture

The backend follows the **Model-View-Controller (MVC)** design pattern for better code organization and maintainability:

### Model (`models/`)
- **Item.js**: Defines the data structure and schema using Mongoose
- Handles data validation and database interactions
- Contains the business logic related to data

### Controller (`controllers/`)
- **itemController.js**: Contains all the business logic for handling requests
- Processes incoming requests and returns appropriate responses
- Acts as an intermediary between Routes and Models
- Functions: `getAllItems`, `getItemById`, `createItem`, `updateItem`, `deleteItem`

### Routes (`routes/`)
- **items.js**: Defines API endpoints and maps them to controller functions
- Handles HTTP methods (GET, POST, PUT, DELETE)
- Keeps routing logic separate from business logic

### Config (`config/`)
- **db.js**: Database connection configuration
- Centralizes database setup and connection handling

### Benefits of MVC Pattern:
- **Separation of Concerns**: Each component has a specific responsibility
- **Maintainability**: Easier to update and debug code
- **Scalability**: Simple to add new features or models
- **Testability**: Controllers can be tested independently
- **Reusability**: Controllers can be reused across different routes

## React Architecture

The frontend follows **modern React best practices** with a scalable, maintainable architecture:

### Directory Structure

#### `/src/api/`
- **apiClient.js**: Configured Axios instance with interceptors
- Centralized HTTP client configuration
- Request/response interceptors for error handling and auth tokens
- Configurable timeouts and base URL

#### `/src/services/`
- **itemService.js**: API service layer for item-related operations
- Encapsulates all API calls
- Clean separation between UI and API logic
- Reusable across components
- Returns promises for async operations

#### `/src/hooks/`
Custom React hooks for state management and logic reuse:
- **useItems.js**: Manages item state and CRUD operations
- **useForm.js**: Handles form state, validation, and submission
- Encapsulates complex logic
- Promotes DRY (Don't Repeat Yourself) principle
- Easy to test in isolation

#### `/src/components/`
Organized component structure:
- **common/**: Reusable UI components (Alert, Spinner, EmptyState)
- **ItemCard.js**: Individual item display component
- **ItemForm.js**: Form component with validation
- **ItemList.js**: List container component
- **index.js**: Barrel exports for clean imports

#### `/src/constants/`
- **index.js**: Application constants and configuration
- API endpoints, messages, validation rules
- Single source of truth for app-wide constants
- Easy to maintain and update

#### `/src/utils/`
Utility functions for common operations:
- **helpers.js**: Format dates, prices, text manipulation
- **validators.js**: Form validation logic
- Pure functions for easy testing
- Reusable across the application

### Architecture Principles

**1. Separation of Concerns**
- Components focus on UI rendering
- Hooks manage state and business logic
- Services handle API communication
- Utils provide reusable helper functions

**2. Component Composition**
- Small, focused components
- Reusable common components
- PropTypes for type checking
- Clear component hierarchy

**3. Custom Hooks Pattern**
- Extract complex logic from components
- Share stateful logic across components
- Cleaner, more readable components
- Easier testing and debugging

**4. Service Layer Pattern**
- All API calls go through service layer
- Components don't directly call APIs
- Easy to mock for testing
- Can be swapped without changing components

**5. Constants Management**
- Centralized configuration
- No magic strings in code
- Easy to update application-wide settings
- Environment-based configuration support

**6. Code Organization**
- Feature-based organization where applicable
- Barrel exports (index.js) for clean imports
- Consistent naming conventions
- Self-documenting file structure

### Benefits of This Architecture

✅ **Maintainability**: Easy to find and update code
✅ **Scalability**: Simple to add new features
✅ **Testability**: Components and hooks can be tested in isolation
✅ **Reusability**: Hooks, services, and utils are reusable
✅ **Readability**: Clear structure and separation of concerns
✅ **Type Safety**: PropTypes validation for component props
✅ **Developer Experience**: Clean imports and intuitive organization

## Prerequisites

Before running this application, make sure you have the following installed:

- Node.js (v14 or higher)
- npm or yarn
- MongoDB (running locally or MongoDB Atlas account)

## Installation

### 1. Clone the repository

```bash
cd crud-part-one
```

### 2. Install Backend Dependencies

```bash
cd backend
npm install
```

### 3. Install Frontend Dependencies

```bash
cd ../frontend
npm install
```

**Note**: Make sure to install `prop-types` if not already included:
```bash
npm install prop-types
```

### 4. Set up Environment Variables (Optional)

**Frontend** (optional):
Copy `.env.example` to `.env` in the frontend directory and customize if needed:
```bash
cd frontend
cp .env.example .env
```

The default configuration in `src/constants/index.js` will work without a `.env` file.

### 5. Set up MongoDB

**Option A: Local MongoDB**
- Make sure MongoDB is installed and running on your machine
- The default connection string is `mongodb://localhost:27017/crudapp`

**Option B: MongoDB Atlas**
- Create a free account at [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)
- Create a new cluster
- Get your connection string
- Update the `MONGODB_URI` in `backend/.env` file

### 6. Configure Backend Environment Variables

The `backend/.env` file is already created with default values:

```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/crudapp
```

Update the `MONGODB_URI` if you're using MongoDB Atlas or a different configuration.

## Quick Start

If you have MongoDB running locally and want to start quickly:

```bash
# Terminal 1 - Backend
cd backend
npm install
npm start

# Terminal 2 - Frontend
cd frontend
npm install
npm start
```

The app will open at `http://localhost:3000` with the backend running on `http://localhost:5000`.

## Running the Application

### 1. Start MongoDB

If using local MongoDB:

```bash
# Windows
net start MongoDB

# macOS/Linux
sudo systemctl start mongod
```

### 2. Start the Backend Server

```bash
cd backend
npm start
```

The backend server will run on `http://localhost:5000`

For development with auto-restart:
```bash
npm run dev
```

### 3. Start the Frontend

Open a new terminal window:

```bash
cd frontend
npm start
```

The React app will run on `http://localhost:3000` and automatically open in your browser.

## API Endpoints

### Items

- `GET /api/items` - Get all items
- `GET /api/items/:id` - Get a single item by ID
- `POST /api/items` - Create a new item
- `PUT /api/items/:id` - Update an item by ID
- `DELETE /api/items/:id` - Delete an item by ID

### Request/Response Examples

**Create Item (POST)**
```json
{
  "name": "Laptop",
  "description": "High-performance laptop",
  "price": 999.99
}
```

**Response**
```json
{
  "_id": "507f1f77bcf86cd799439011",
  "name": "Laptop",
  "description": "High-performance laptop",
  "price": 999.99,
  "createdAt": "2024-01-15T10:30:00.000Z",
  "updatedAt": "2024-01-15T10:30:00.000Z"
}
```

## Usage

1. **Add Item**: Fill in the form on the left side with item name, description, and price, then click "Add Item"
2. **View Items**: All items are displayed as cards on the right side
3. **Edit Item**: Click the pencil icon on any item card to edit it
4. **Delete Item**: Click the trash icon on any item card to delete it (confirmation required)

## Features in Detail

### Item Management
- Add new items with name, description, and price
- View all items in a responsive grid layout
- Edit existing items
- Delete items with confirmation dialog

### Form Validation
- All fields are required
- Price must be a positive number
- Real-time form validation

### User Interface
- Clean and modern design with Bootstrap 5
- Responsive layout for mobile and desktop
- Loading states and error handling
- Empty state when no items exist

## Troubleshooting

### Backend won't start
- Make sure MongoDB is running
- Check if port 5000 is available
- Verify environment variables in `.env` file

### Frontend won't connect to backend
- Ensure backend server is running on port 5000
- Check proxy configuration in `frontend/package.json`
- Clear browser cache and restart

### MongoDB connection error
- Verify MongoDB is running: `mongo` or `mongosh`
- Check connection string in `.env` file
- For Atlas, ensure your IP is whitelisted

## Future Enhancements

- [ ] Add authentication and authorization
- [ ] Implement pagination for items list
- [ ] Add search and filter functionality
- [ ] Include image upload for items
- [ ] Add categories/tags for items
- [ ] Export data to CSV/PDF
- [ ] Add unit and integration tests
- [ ] Implement caching strategies
- [ ] Add real-time updates with WebSockets
- [ ] Docker containerization

## Code Quality & Best Practices

This application follows industry-standard best practices:

### Backend (Node.js/Express)
✅ MVC architecture pattern
✅ Separation of concerns (Routes, Controllers, Models)
✅ Centralized database configuration
✅ Error handling middleware
✅ Environment-based configuration
✅ RESTful API design

### Frontend (React)
✅ Modern React architecture
✅ Custom hooks for logic reuse
✅ Service layer for API calls
✅ Component composition pattern
✅ PropTypes validation
✅ Constants management
✅ Utility functions for common operations
✅ Form validation
✅ Loading and error states
✅ Responsive design
✅ Accessibility features

### Code Organization
✅ Clear folder structure
✅ Barrel exports for clean imports
✅ Consistent naming conventions
✅ Self-documenting code
✅ Comments and JSDoc where needed

## Contributing

Feel free to fork this project and submit pull requests for any improvements.

## License

This project is open source and available under the MIT License.

## Contact

For any questions or suggestions, please open an issue in the repository.

---

Happy Coding! 🚀

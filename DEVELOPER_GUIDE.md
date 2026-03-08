# Developer Quick Reference

Quick reference guide for developers working on this project.

## Project Structure

```
crud-part-one/
├── backend/              # Node.js/Express backend
│   ├── config/          # Configuration files
│   ├── controllers/     # Request handlers (business logic)
│   ├── models/          # Database schemas
│   ├── routes/          # API endpoints
│   └── server.js        # Entry point
│
├── frontend/            # React frontend
│   └── src/
│       ├── api/         # HTTP client configuration
│       ├── components/  # React components
│       │   └── common/  # Reusable UI components
│       ├── constants/   # App-wide constants
│       ├── hooks/       # Custom React hooks
│       ├── services/    # API service layer
│       └── utils/       # Helper functions
│
├── ARCHITECTURE.md      # Detailed architecture docs
├── CONTRIBUTING.md      # Contribution guidelines
├── CHANGELOG.md         # Version history
└── README.md           # Main documentation
```

## Key Concepts

### Backend (MVC Pattern)

**Models** → Define data structure
```javascript
// models/Item.js
const itemSchema = new mongoose.Schema({
  name: String,
  description: String,
  price: Number
});
```

**Controllers** → Handle business logic
```javascript
// controllers/itemController.js
const getAllItems = async (req, res) => {
  const items = await Item.find();
  res.json(items);
};
```

**Routes** → Map URLs to controllers
```javascript
// routes/items.js
router.get('/', getAllItems);
router.post('/', createItem);
```

### Frontend Architecture

**Components** → UI rendering
```javascript
const ItemCard = ({ item, onEdit, onDelete }) => {
  return <div>{item.name}</div>;
};
```

**Custom Hooks** → Reusable logic
```javascript
const useItems = () => {
  const [items, setItems] = useState([]);
  const fetchItems = async () => { /* ... */ };
  return { items, fetchItems };
};
```

**Services** → API communication
```javascript
const itemService = {
  getAllItems: () => apiClient.get('/items'),
  createItem: (data) => apiClient.post('/items', data)
};
```

## Common Tasks

### Add New API Endpoint

1. **Create controller function** (`controllers/`)
```javascript
const newFunction = async (req, res) => {
  // Logic here
};
```

2. **Add route** (`routes/`)
```javascript
router.get('/new-endpoint', newFunction);
```

3. **Update service** (`frontend/src/services/`)
```javascript
newAction: async () => {
  return await apiClient.get('/items/new-endpoint');
}
```

### Create New Component

1. **Create component file** (`components/`)
```javascript
import React from 'react';
import PropTypes from 'prop-types';

const NewComponent = ({ prop1 }) => {
  return <div>{prop1}</div>;
};

NewComponent.propTypes = {
  prop1: PropTypes.string.isRequired
};

export default NewComponent;
```

2. **Export from index.js**
```javascript
export { default as NewComponent } from './NewComponent';
```

### Add Custom Hook

1. **Create hook file** (`hooks/`)
```javascript
import { useState, useEffect } from 'react';

const useCustom = () => {
  const [state, setState] = useState(null);
  
  useEffect(() => {
    // Logic
  }, []);
  
  return { state };
};

export default useCustom;
```

2. **Export from index.js**
```javascript
export { default as useCustom } from './useCustom';
```

### Add Utility Function

1. **Add to appropriate file** (`utils/helpers.js` or `utils/validators.js`)
```javascript
export const formatCurrency = (amount) => {
  return `$${parseFloat(amount).toFixed(2)}`;
};
```

2. **Import and use**
```javascript
import { formatCurrency } from '../utils/helpers';
```

## File Naming Conventions

| Type | Convention | Example |
|------|-----------|---------|
| Components | PascalCase | `ItemCard.js` |
| Hooks | camelCase with 'use' | `useItems.js` |
| Services | camelCase | `itemService.js` |
| Utils | camelCase | `helpers.js` |
| Constants | UPPER_SNAKE_CASE | `API_ENDPOINTS` |
| Files | camelCase/PascalCase | `apiClient.js` |

## Import Patterns

### With Barrel Exports
```javascript
// Good (using barrel exports)
import { Alert, Spinner } from '../components/common';
import { useItems, useForm } from '../hooks';

// Instead of
import Alert from '../components/common/Alert';
import Spinner from '../components/common/Spinner';
```

### Named vs Default Exports
```javascript
// Default export
export default ComponentName;
import ComponentName from './ComponentName';

// Named export
export const functionName = () => {};
import { functionName } from './file';
```

## API Response Format

### Success Response
```javascript
{
  "_id": "507f1f77bcf86cd799439011",
  "name": "Item Name",
  "description": "Description",
  "price": 99.99,
  "createdAt": "2024-01-15T10:30:00.000Z",
  "updatedAt": "2024-01-15T10:30:00.000Z"
}
```

### Error Response
```javascript
{
  "message": "Error description"
}
```

## Environment Variables

### Backend (.env)
```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/crudapp
```

### Frontend (.env)
```env
REACT_APP_API_URL=http://localhost:5000/api
```

## Common Commands

### Backend
```bash
npm start          # Start server
npm run dev        # Start with nodemon
```

### Frontend
```bash
npm start          # Start dev server
npm run build      # Production build
npm test           # Run tests
```

## Debugging Tips

### Backend Issues
- Check MongoDB is running: `mongosh` or `mongo`
- Check environment variables in `.env`
- Check console for error messages
- Verify API endpoints with Postman/Insomnia

### Frontend Issues
- Check browser console for errors
- Verify API URL in constants
- Check network tab for failed requests
- Use React DevTools for component debugging

## PropTypes Reference

```javascript
import PropTypes from 'prop-types';

ComponentName.propTypes = {
  // Primitives
  string: PropTypes.string,
  number: PropTypes.number,
  bool: PropTypes.bool,
  func: PropTypes.func,
  array: PropTypes.array,
  object: PropTypes.object,
  
  // Required
  requiredString: PropTypes.string.isRequired,
  
  // Specific shape
  user: PropTypes.shape({
    id: PropTypes.string,
    name: PropTypes.string
  }),
  
  // Array of specific type
  items: PropTypes.arrayOf(PropTypes.object),
  
  // One of specific values
  status: PropTypes.oneOf(['active', 'inactive']),
  
  // Any type
  anything: PropTypes.any
};
```

## Useful Resources

- [React Documentation](https://react.dev/)
- [Express.js Guide](https://expressjs.com/)
- [Mongoose Documentation](https://mongoosejs.com/)
- [Bootstrap 5 Documentation](https://getbootstrap.com/)
- [Axios Documentation](https://axios-http.com/)

## Contact & Support

- Check [README.md](README.md) for full documentation
- See [CONTRIBUTING.md](CONTRIBUTING.md) for contribution guidelines
- Review [ARCHITECTURE.md](ARCHITECTURE.md) for architecture details

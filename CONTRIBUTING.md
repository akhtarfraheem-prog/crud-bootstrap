# Contributing to CRUD Application

Thank you for considering contributing to this project! This document provides guidelines and standards for contributing.

## Getting Started

1. Fork the repository
2. Clone your fork: `git clone <your-fork-url>`
3. Create a new branch: `git checkout -b feature/your-feature-name`
4. Make your changes
5. Test your changes thoroughly
6. Commit your changes: `git commit -m "Description of changes"`
7. Push to your fork: `git push origin feature/your-feature-name`
8. Create a Pull Request

## Code Standards

### Backend (Node.js/Express)

#### Folder Structure
- Place controllers in `/backend/controllers/`
- Place models in `/backend/models/`
- Place routes in `/backend/routes/`
- Place configuration in `/backend/config/`

#### Naming Conventions
- Use camelCase for functions and variables
- Use PascalCase for models and classes
- Use descriptive names that explain purpose

#### Best Practices
- Follow MVC pattern
- Keep controllers thin, move logic to services if needed
- Use async/await for asynchronous operations
- Always handle errors properly
- Add JSDoc comments for functions
- Validate input data
- Use proper HTTP status codes

#### Example Controller Function
```javascript
/**
 * @desc    Get all items
 * @route   GET /api/items
 * @access  Public
 */
const getAllItems = async (req, res) => {
  try {
    const items = await Item.find().sort({ createdAt: -1 });
    res.json(items);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
```

### Frontend (React)

#### Folder Structure
- Place components in `/src/components/`
- Place common/reusable components in `/src/components/common/`
- Place custom hooks in `/src/hooks/`
- Place services in `/src/services/`
- Place utilities in `/src/utils/`
- Place constants in `/src/constants/`

#### Naming Conventions
- Use PascalCase for component files and names
- Use camelCase for functions, variables, and hooks
- Prefix custom hooks with "use" (e.g., `useItems`)
- Use descriptive names

#### Component Structure
```javascript
import React from 'react';
import PropTypes from 'prop-types';

/**
 * Component description
 */
const ComponentName = ({ prop1, prop2 }) => {
  // Component logic

  return (
    // JSX
  );
};

ComponentName.propTypes = {
  prop1: PropTypes.string.isRequired,
  prop2: PropTypes.func,
};

ComponentName.defaultProps = {
  prop2: () => {},
};

export default ComponentName;
```

#### Best Practices
- Use functional components with hooks
- Add PropTypes validation for all props
- Keep components small and focused
- Use custom hooks for complex logic
- Use the service layer for API calls
- Handle loading and error states
- Use constants instead of magic strings
- Add JSDoc comments for complex functions
- Follow accessibility best practices

#### Custom Hook Structure
```javascript
import { useState, useEffect } from 'react';

/**
 * Custom hook description
 * @param {*} params - Parameters
 * @returns {Object} Return values
 */
const useCustomHook = (params) => {
  const [state, setState] = useState(initialValue);

  useEffect(() => {
    // Effect logic
  }, [dependencies]);

  return {
    state,
    // other values/functions
  };
};

export default useCustomHook;
```

## Git Commit Messages

Follow conventional commit format:

```
type(scope): subject

body (optional)

footer (optional)
```

### Types
- `feat`: New feature
- `fix`: Bug fix
- `docs`: Documentation changes
- `style`: Code style changes (formatting, etc.)
- `refactor`: Code refactoring
- `test`: Adding or updating tests
- `chore`: Maintenance tasks

### Examples
```
feat(items): add search functionality
fix(api): resolve CORS issue
docs(readme): update installation instructions
refactor(hooks): extract useItems hook
```

## Pull Request Process

1. **Update Documentation**: Update README.md if needed
2. **Test Your Changes**: Ensure all features work as expected
3. **Clean Code**: Remove console.logs and debug code
4. **Follow Standards**: Ensure code follows project standards
5. **Descriptive PR**: Write a clear PR description explaining changes

### PR Template
```markdown
## Description
Brief description of changes

## Type of Change
- [ ] Bug fix
- [ ] New feature
- [ ] Documentation update
- [ ] Code refactoring

## Testing
How to test the changes

## Screenshots (if applicable)

## Checklist
- [ ] Code follows project standards
- [ ] Self-review completed
- [ ] Documentation updated
- [ ] No console errors
- [ ] Tested on different screen sizes (for UI changes)
```

## Testing Guidelines

### Before Submitting
- [ ] Backend server starts without errors
- [ ] Frontend builds and runs without errors
- [ ] All CRUD operations work correctly
- [ ] Form validation works
- [ ] Error handling works
- [ ] Responsive design works on mobile/tablet/desktop
- [ ] No console errors or warnings
- [ ] PropTypes validation passes

### Manual Testing Checklist
- [ ] Create new item
- [ ] View all items
- [ ] Edit existing item
- [ ] Delete item
- [ ] Form validation on empty fields
- [ ] Form validation on invalid data
- [ ] Error messages display correctly
- [ ] Loading states work
- [ ] Empty state displays correctly

## Questions?

If you have questions, please:
1. Check existing issues
2. Read the documentation
3. Open a new issue with your question

## Code of Conduct

- Be respectful and inclusive
- Welcome newcomers
- Provide constructive feedback
- Focus on the code, not the person

Thank you for contributing! 🎉

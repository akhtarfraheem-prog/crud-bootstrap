# Application Architecture Overview

## Full-Stack Architecture

```
┌─────────────────────────────────────────────────────────────┐
│                        CLIENT SIDE                           │
│                                                              │
│  ┌──────────────────────────────────────────────────────┐  │
│  │                   React Frontend                      │  │
│  │                                                        │  │
│  │  ┌────────────┐  ┌──────────┐  ┌─────────────────┐  │  │
│  │  │ Components │  │  Hooks   │  │    Constants    │  │  │
│  │  │            │  │          │  │                 │  │  │
│  │  │ - ItemList │  │ - useItems│ │ - API Endpoints│  │  │
│  │  │ - ItemForm │  │ - useForm │  │ - Messages     │  │  │
│  │  │ - ItemCard │  │          │  │                 │  │  │
│  │  │ - Common   │  │          │  │                 │  │  │
│  │  └──────┬─────┘  └────┬─────┘  └─────────────────┘  │  │
│  │         │             │                              │  │
│  │         └─────────────┼──────────────┐               │  │
│  │                       │              │               │  │
│  │              ┌────────▼─────┐  ┌────▼──────┐        │  │
│  │              │   Services   │  │   Utils   │        │  │
│  │              │              │  │           │        │  │
│  │              │ - itemService│  │ - helpers │        │  │
│  │              │              │  │ - validators│      │  │
│  │              └──────┬───────┘  └───────────┘        │  │
│  │                     │                                │  │
│  │              ┌──────▼───────┐                        │  │
│  │              │   API Client │                        │  │
│  │              │  (Axios)     │                        │  │
│  │              └──────┬───────┘                        │  │
│  └─────────────────────┼────────────────────────────────┘  │
│                        │                                   │
└────────────────────────┼───────────────────────────────────┘
                         │
                    HTTP │ REST API
                         │
┌────────────────────────┼───────────────────────────────────┐
│                        │        SERVER SIDE                 │
│                        │                                   │
│  ┌─────────────────────▼────────────────────────────────┐  │
│  │                Express.js Backend                    │  │
│  │                                                       │  │
│  │  ┌──────────┐      ┌──────────────┐   ┌─────────┐  │  │
│  │  │  Routes  │────▶ │ Controllers  │─▶ │ Models  │  │  │
│  │  │          │      │              │   │         │  │  │
│  │  │ items.js │      │itemController│   │ Item.js │  │  │
│  │  │          │      │              │   │         │  │  │
│  │  └──────────┘      └──────────────┘   └────┬────┘  │  │
│  │                                              │       │  │
│  │                    ┌────────────┐            │       │  │
│  │                    │   Config   │            │       │  │
│  │                    │            │            │       │  │
│  │                    │   db.js    │────────────┘       │  │
│  │                    └────────────┘                    │  │
│  └───────────────────────────────────────────────────────┘  │
│                                                              │
└──────────────────────────┬───────────────────────────────────┘
                           │
                      ┌────▼─────┐
                      │ MongoDB  │
                      │ Database │
                      └──────────┘
```

## Frontend Data Flow

```
User Interaction
      │
      ▼
┌──────────────┐
│  Component   │ (ItemForm, ItemList, ItemCard)
└──────┬───────┘
       │
       ▼
┌──────────────┐
│ Custom Hook  │ (useItems, useForm)
└──────┬───────┘
       │
       ▼
┌──────────────┐
│   Service    │ (itemService)
└──────┬───────┘
       │
       ▼
┌──────────────┐
│  API Client  │ (axios instance)
└──────┬───────┘
       │
       ▼
    Backend API
```

## Backend Request Flow (MVC)

```
HTTP Request
      │
      ▼
┌──────────────┐
│    Route     │ (Define endpoint, HTTP method)
└──────┬───────┘
       │
       ▼
┌──────────────┐
│  Controller  │ (Business logic, validation)
└──────┬───────┘
       │
       ▼
┌──────────────┐
│    Model     │ (Data structure, DB operations)
└──────┬───────┘
       │
       ▼
┌──────────────┐
│   MongoDB    │
└──────┬───────┘
       │
       ▼
   Response to Client
```

## Component Hierarchy

```
App
├── Alert (common)
├── ItemForm
│   └── useForm hook
│       └── validators
└── ItemList
    ├── Spinner (common)
    ├── EmptyState (common)
    └── ItemCard
        └── helpers (formatPrice, formatDate)
```

## Key Architectural Patterns

### Frontend
- **Custom Hooks Pattern**: Encapsulate stateful logic
- **Service Layer Pattern**: Separate API calls from components
- **Component Composition**: Build complex UIs from simple components
- **Utility Functions**: Pure, reusable helper functions
- **Constants Management**: Centralized configuration

### Backend
- **MVC Pattern**: Separation of concerns
- **RESTful API**: Standard HTTP methods and status codes
- **Middleware Pattern**: Request/response processing
- **Schema Validation**: Mongoose validation
- **Error Handling**: Centralized error responses

## Technology Stack

### Frontend
- React 18 (UI Library)
- React Hooks (State Management)
- Axios (HTTP Client)
- Bootstrap 5 (UI Framework)
- PropTypes (Type Checking)

### Backend
- Node.js (Runtime)
- Express.js (Web Framework)
- MongoDB (Database)
- Mongoose (ODM)

## Development Workflow

1. **User interacts with Component**
2. **Component calls Custom Hook**
3. **Hook calls Service layer**
4. **Service makes API request via apiClient**
5. **Backend Route receives request**
6. **Controller processes request**
7. **Model interacts with Database**
8. **Response flows back through the layers**
9. **Component updates UI with new data**

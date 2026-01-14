# Property List Dynamic UI - Agile Development Quick Refresh

A comprehensive property listing application demonstrating agile development practices including TDD, CDD, Dynamic UI, automated testing, and monorepo management.

## 🎯 Project Overview

This project showcases 6 key development activities in one integrated application:

- **Turborepo Monorepo**: Multi-package workspace management
- **TDD (Test-Driven Development)**: Backend API with Jest + SuperTest
- **CDD (Component-Driven Development)**: Reusable PropertyCard component
- **Dynamic UI Approaches**: 4 different data rendering strategies
- **Automated Testing**: Unit and integration tests
- **API Development**: Node.js + Express backend

## 🚀 Features

### Dynamic UI Approaches
- **State-Driven**: Interactive property management with add/remove
- **JSON File**: Static data loaded from JSON configuration
- **Config-Driven**: Properties defined in configuration objects
- **API-Driven**: Real-time data fetched from backend API

### Reusable Components
- **PropertyCard**: Large and small variants with MUI styling
- **PropertyListPage**: Tabbed interface showcasing all approaches
- **Responsive Design**: Mobile-friendly layouts

### Backend API
- **RESTful Endpoints**: `/api/properties` with proper response format
- **Type Safety**: Shared TypeScript interfaces
- **Test Coverage**: Comprehensive API testing

## 🏗️ Architecture

```
property-project/
├── frontend/           # Next.js + React + MUI
├── backend/            # Node.js + Express + TypeScript
├── shared/             # TypeScript types and interfaces
├── docs/               # How-To guides and documentation
└── turbo.json          # Turborepo configuration
```

## 🛠️ Tech Stack

### Frontend
- **Next.js 16** - React framework
- **TypeScript** - Type safety
- **Material-UI** - Component library
- **Axios** - HTTP client
- **Jest + React Testing Library** - Component testing

### Backend
- **Node.js + Express** - API server
- **TypeScript** - Type safety
- **Jest + SuperTest** - API testing
- **CORS** - Cross-origin support

### Development Tools
- **Turborepo** - Monorepo management and build orchestration
- **ESLint** - Code linting
- **Prettier** - Code formatting

## 🚀 Getting Started

### Prerequisites
- Node.js 18+
- npm 11+

### Installation

1. **Clone and install dependencies:**
```bash
git clone <repository-url>
cd property-project
npm install
```

2. **Start development servers:**
```bash
# Start all services (frontend + backend)
npm run dev

# Or start individually:
npm run dev:frontend  # Frontend on http://localhost:3000
npm run dev:backend   # Backend on http://localhost:3001
```

3. **Run tests:**
```bash
# All tests
npm test

# Frontend tests only
npm run test:frontend

# Backend tests only
npm run test:backend
```

## 📖 How-To Guides

Comprehensive guides for each development practice:

- **[TDD Guide](docs/TDD-How-To.md)**: Test-Driven Development with Jest
- **[CDD Guide](docs/CDD-How-To.md)**: Building Reusable Components
- **[Dynamic UI Guide](docs/Dynamic-UI-How-To.md)**: 4 UI Rendering Approaches
- **[API Backend Guide](docs/API-Backend-How-To.md)**: Building & Testing APIs
- **[Testing Guide](docs/Automated-Testing-How-To.md)**: Unit, Integration & E2E Testing
- **[Monorepo Guide](docs/Monorepo-Management-How-To.md)**: Turborepo Management

## 🎨 UI Preview

### Property List Interface
- Tabbed interface switching between data sources
- Responsive card layouts (large/small variants)
- Interactive state management
- Loading and error states

### Component Variants
```tsx
// Large variant - detailed view
<PropertyCard property={property} variant="large" />

// Small variant - compact view
<PropertyCard property={property} variant="small" />
```

## 🧪 Testing

### Backend API Tests
```bash
cd backend
npm test
```
- HTTP endpoint validation
- Response structure testing
- Error handling verification

### Frontend Component Tests
```bash
cd frontend
npm test
```
- Component rendering tests
- Props validation
- User interaction testing

## 📊 API Endpoints

### GET /api/properties
Returns a list of properties with consistent response format.

**Response:**
```json
{
  "success": true,
  "data": [
    {
      "id": "1",
      "title": "Modern Downtown Apartment",
      "price": 250000,
      "status": "available",
      "image": "https://...",
      "description": "...",
      "location": "Downtown"
    }
  ]
}
```

## 🔧 Available Scripts

### Root Scripts
```bash
npm run dev          # Start all development servers
npm run build        # Build all packages
npm run test         # Run all tests
npm run lint         # Lint all packages
npm run clean        # Clean build artifacts
```

### Package-Specific Scripts
```bash
npm run dev:frontend     # Start frontend only
npm run dev:backend      # Start backend only
npm run build:frontend   # Build frontend only
npm run build:backend    # Build backend only
npm run test:frontend    # Test frontend only
npm run test:backend     # Test backend only
```

## 📁 Project Structure Details

### Frontend (`/frontend`)
```
src/
├── components/PropertyCard.tsx    # Reusable property component
├── pages/PropertyListPage.tsx     # Main listing page
├── types/index.ts                 # Local type definitions
├── data/properties.json           # Static JSON data
└── config/propertyCardConfig.ts   # Configuration objects
```

### Backend (`/backend`)
```
src/
├── index.ts                       # Express app setup
├── routes/properties.ts           # API routes
└── ../tests/properties.test.ts    # API tests
```

### Shared (`/shared/types`)
```
src/index.ts                       # Shared TypeScript interfaces
```

## 🤝 Development Practices Demonstrated

### Test-Driven Development (TDD)
- Tests written before implementation
- Red-Green-Refactor cycle
- API contract definition through tests

### Component-Driven Development (CDD)
- Reusable components with variants
- Props-based customization
- Consistent styling and behavior

### Dynamic UI Patterns
- State management for interactivity
- Static data for configuration
- API integration for real-time data
- Configuration-driven customization

### Monorepo Management
- Shared code between packages
- Efficient builds with Turborepo
- Consistent tooling across packages

## 🚢 Deployment

### Frontend
The Next.js application can be deployed to Vercel, Netlify, or any static hosting service.

### Backend
The Express API can be deployed to Railway, Render, Heroku, or any Node.js hosting service.

### Environment Variables
```env
# Backend
PORT=3001
NODE_ENV=production

# Frontend
NEXT_PUBLIC_API_URL=https://your-api-domain.com
```

## 📚 Learning Outcomes

This project serves as a comprehensive reference for:

- Modern fullstack development workflows
- Testing strategies and best practices
- Component architecture and reusability
- API design and documentation
- Monorepo management and tooling

## 📄 License

This project is for educational purposes as part of an agile development activities refresh.

## 🙏 Acknowledgments

- Turborepo for monorepo management
- Material-UI for component library
- Jest and React Testing Library for testing
- Express.js for API framework

---

**Time Spent**: 5 hours
**Practices Covered**: 6 development activities
**Components**: 4 UI approaches, reusable components, tested API
**Documentation**: 5 How-To guides + reflections
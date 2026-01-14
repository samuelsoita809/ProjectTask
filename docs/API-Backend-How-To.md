# How We Build & Test APIs in XSP Using Drizzle, Express & Postman

## Overview
Building robust APIs requires careful planning, implementation, and testing. Our property listing project demonstrates a complete API development workflow using Node.js, Express, and modern testing practices.

## API Architecture Overview

### Project Structure
```
backend/
├── src/
│   ├── index.ts          # Express app setup
│   ├── routes/
│   │   └── properties.ts # API routes
│   └── controllers/      # Business logic (future)
├── tests/
│   └── properties.test.ts # API tests
└── package.json
```

### Express App Setup
```typescript
// src/index.ts
import express from 'express';
import cors from 'cors';
import propertiesRouter from './routes/properties';

const app = express();
const PORT = process.env.PORT || 3001;

// Middleware
app.use(cors());
app.use(express.json());

// Routes
app.use('/api', propertiesRouter);

// Health check
app.get('/health', (req, res) => {
  res.json({ status: 'OK', message: 'Backend API is running' });
});

app.listen(PORT, () => {
  console.log(`Backend API server running on port ${PORT}`);
});
```

## API Route Implementation

### Properties Endpoint
```typescript
// src/routes/properties.ts
import { Router } from 'express';
import { Property, ApiResponse } from '@property-project/shared';

const router = Router();

// Mock data (replace with database in production)
const mockProperties: Property[] = [
  {
    id: '1',
    title: 'Modern Downtown Apartment',
    price: 250000,
    status: 'available'
  }
];

// GET /api/properties
router.get('/properties', (req, res) => {
  const response: ApiResponse<Property[]> = {
    success: true,
    data: mockProperties
  };
  res.json(response);
});

export default router;
```

## Response Format Standardization

### Consistent API Responses
```typescript
interface ApiResponse<T> {
  success: boolean;
  data?: T;
  error?: string;
}

// Success response
{
  "success": true,
  "data": [...]
}

// Error response
{
  "success": false,
  "error": "Failed to fetch properties"
}
```

## Testing Strategy: TDD Approach

### Test Structure
```typescript
// tests/properties.test.ts
import request from 'supertest';
import app from '../src/index';

describe('Properties API', () => {
  it('should return a list of properties', async () => {
    const response = await request(app)
      .get('/api/properties')
      .expect(200);

    expect(response.body).toHaveProperty('success', true);
    expect(Array.isArray(response.body.data)).toBe(true);
  });

  it('should return properties with correct structure', async () => {
    const response = await request(app).get('/api/properties');

    const properties = response.body.data;
    if (properties.length > 0) {
      const property = properties[0];
      expect(property).toHaveProperty('id');
      expect(property).toHaveProperty('title');
      // ... more validations
    }
  });
});
```

### Running Tests
```bash
# Run tests once
npm test

# Run tests in watch mode
npm run test:watch

# Run with coverage
npm test -- --coverage
```

## Postman Testing

### Setting Up Requests
1. **Create Collection**: "Property API"
2. **Add Request**: GET Properties
   - URL: `http://localhost:3001/api/properties`
   - Method: GET

### Testing Response
```json
{
  "success": true,
  "data": [
    {
      "id": "1",
      "title": "Modern Downtown Apartment",
      "price": 250000,
      "status": "available"
    }
  ]
}
```

### Environment Variables
```json
{
  "base_url": "http://localhost:3001",
  "api_version": "api"
}
```

## Database Integration (Future)

### Drizzle ORM Setup
```typescript
// src/db/schema.ts
import { mysqlTable, serial, varchar, int } from 'drizzle-orm/mysql-core';

export const properties = mysqlTable('properties', {
  id: serial('id').primaryKey(),
  title: varchar('title', { length: 255 }),
  price: int('price'),
  status: varchar('status', { length: 20 })
});

// src/db/index.ts
import { drizzle } from 'drizzle-orm/mysql2';
import mysql from 'mysql2/promise';

const connection = await mysql.createConnection({
  host: process.env.DB_HOST,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME
});

export const db = drizzle(connection);
```

### Using Database in Routes
```typescript
// src/routes/properties.ts
import { db } from '../db';
import { properties } from '../db/schema';

router.get('/properties', async (req, res) => {
  try {
    const allProperties = await db.select().from(properties);
    res.json({
      success: true,
      data: allProperties
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: 'Failed to fetch properties'
    });
  }
});
```

## Error Handling

### Global Error Middleware
```typescript
// src/middleware/errorHandler.ts
import { Request, Response, NextFunction } from 'express';

export const errorHandler = (
  error: Error,
  req: Request,
  res: Response,
  next: NextFunction
) => {
  console.error(error.stack);

  res.status(500).json({
    success: false,
    error: 'Internal server error'
  });
};
```

### Validation Middleware
```typescript
// src/middleware/validation.ts
export const validateProperty = (req: Request, res: Response, next: NextFunction) => {
  const { title, price } = req.body;

  if (!title || typeof title !== 'string') {
    return res.status(400).json({
      success: false,
      error: 'Title is required and must be a string'
    });
  }

  if (!price || typeof price !== 'number') {
    return res.status(400).json({
      success: false,
      error: 'Price is required and must be a number'
    });
  }

  next();
};
```

## Environment Configuration

### .env File
```env
PORT=3001
NODE_ENV=development
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=password
DB_NAME=property_db
```

### Environment Variables in Code
```typescript
import dotenv from 'dotenv';
dotenv.config();

const PORT = process.env.PORT || 3001;
const isProduction = process.env.NODE_ENV === 'production';
```

## API Documentation

### Swagger/OpenAPI Setup
```typescript
// src/docs/swagger.ts
import swaggerJsdoc from 'swagger-jsdoc';
import swaggerUi from 'swagger-ui-express';

const options = {
  definition: {
    openapi: '3.0.0',
    info: {
      title: 'Property API',
      version: '1.0.0',
      description: 'API for property listings'
    },
    servers: [{ url: 'http://localhost:3001' }]
  },
  apis: ['./src/routes/*.ts']
};

const specs = swaggerJsdoc(options);
app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(specs));
```

## Performance Optimization

### Caching Strategy
```typescript
// src/middleware/cache.ts
import NodeCache from 'node-cache';

const cache = new NodeCache({ stdTTL: 300 }); // 5 minutes

export const cacheMiddleware = (req: Request, res: Response, next: NextFunction) => {
  const key = req.originalUrl;
  const cachedResponse = cache.get(key);

  if (cachedResponse) {
    return res.json(cachedResponse);
  }

  // Store original send method
  const originalSend = res.send;
  res.send = function(body: any) {
    cache.set(key, JSON.parse(body));
    originalSend.call(this, body);
  };

  next();
};
```

## Security Best Practices

### CORS Configuration
```typescript
const corsOptions = {
  origin: process.env.ALLOWED_ORIGINS?.split(',') || ['http://localhost:3000'],
  credentials: true
};
app.use(cors(corsOptions));
```

### Rate Limiting
```typescript
import rateLimit from 'express-rate-limit';

const limiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 100 // limit each IP to 100 requests per windowMs
});
app.use(limiter);
```

## Deployment Considerations

### Process Management
```bash
# Using PM2
pm2 start dist/index.js --name property-api

# Environment-specific configs
pm2 start ecosystem.config.js
```

### Health Checks
```typescript
app.get('/health', (req, res) => {
  // Check database connection
  // Check external services
  res.json({
    status: 'healthy',
    timestamp: new Date().toISOString(),
    uptime: process.uptime()
  });
});
```

## Monitoring and Logging

### Request Logging
```typescript
import morgan from 'morgan';
app.use(morgan('combined')); // or 'dev' for development
```

### Error Monitoring
```typescript
// Using Winston for logging
import winston from 'winston';

const logger = winston.createLogger({
  level: 'info',
  format: winston.format.json(),
  transports: [
    new winston.transports.File({ filename: 'error.log', level: 'error' }),
    new winston.transports.File({ filename: 'combined.log' })
  ]
});
```

## Testing in Production

### Integration Tests
```typescript
describe('API Integration', () => {
  it('should work with real database', async () => {
    // Use test database
    // Seed test data
    // Test full workflows
  });
});
```

### Load Testing
```bash
# Using Artillery
artillery quick --count 50 --num 10 http://localhost:3001/api/properties
```

This comprehensive API development approach ensures our backend services are robust, well-tested, and production-ready. The combination of TDD, proper error handling, and thorough testing creates APIs that are both reliable and maintainable.
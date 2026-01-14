import request from 'supertest';
import app from '../src/index';
import { Property } from '@property-project/shared';

describe('Properties API', () => {
  describe('GET /api/properties', () => {
    it('should return a list of properties', async () => {
      const response = await request(app)
        .get('/api/properties')
        .expect(200);

      expect(response.body).toHaveProperty('success', true);
      expect(response.body).toHaveProperty('data');
      expect(Array.isArray(response.body.data)).toBe(true);
    });

    it('should return properties with correct structure', async () => {
      const response = await request(app)
        .get('/api/properties')
        .expect(200);

      const properties = response.body.data;
      expect(properties.length).toBeGreaterThan(0);

      const property = properties[0];
      expect(property).toHaveProperty('id');
      expect(property).toHaveProperty('title');
      expect(property).toHaveProperty('image');
      expect(property).toHaveProperty('price');
      expect(property).toHaveProperty('status');

      // Validate property structure
      expect(typeof property.id).toBe('number'); // SQLite returns numbers for INTEGER PRIMARY KEY
      expect(typeof property.title).toBe('string');
      expect(typeof property.image).toBe('string');
      expect(typeof property.price).toBe('number');
      expect(['available', 'sold', 'pending']).toContain(property.status);

      // Optional fields
      if (property.description) {
        expect(typeof property.description).toBe('string');
      }
      if (property.location) {
        expect(typeof property.location).toBe('string');
      }
    });

    it('should return all expected properties', async () => {
      const response = await request(app)
        .get('/api/properties')
        .expect(200);

      const properties = response.body.data;
      expect(properties.length).toBe(3); // We have 3 mock properties

      // Check specific properties
      const titles = properties.map((p: Property) => p.title);
      expect(titles).toContain('Modern Downtown Apartment');
      expect(titles).toContain('Cozy Suburban House');
      expect(titles).toContain('Luxury Penthouse');
    });

    it('should return consistent data on multiple calls', async () => {
      const response1 = await request(app).get('/api/properties');
      const response2 = await request(app).get('/api/properties');

      expect(response1.body.data).toEqual(response2.body.data);
    });
  });

  describe('GET /health', () => {
    it('should return health status', async () => {
      const response = await request(app)
        .get('/health')
        .expect(200);

      expect(response.body).toHaveProperty('status', 'OK');
      expect(response.body).toHaveProperty('message', 'Backend API is running');
    });
  });

  describe('Error Handling', () => {
    it('should handle invalid routes gracefully', async () => {
      await request(app)
        .get('/api/invalid-route')
        .expect(404);
    });

    it('should handle malformed requests', async () => {
      const response = await request(app)
        .get('/api/properties')
        .set('Content-Type', 'application/json')
        .expect(200);

      // Should still work despite content-type header
      expect(response.body).toHaveProperty('success', true);
    });
  });

  describe('Response Format', () => {
    it('should return JSON content type', async () => {
      const response = await request(app)
        .get('/api/properties')
        .expect(200);

      expect(response.headers['content-type']).toMatch(/application\/json/);
    });

    it('should have consistent response structure', async () => {
      const response = await request(app)
        .get('/api/properties')
        .expect(200);

      expect(response.body).toHaveProperty('success');
      expect(response.body).toHaveProperty('data');
      expect(Array.isArray(response.body.data)).toBe(true);
    });
  });

  describe('CORS Support', () => {
    it('should allow cross-origin requests', async () => {
      const response = await request(app)
        .options('/api/properties')
        .set('Origin', 'http://localhost:3002')
        .set('Access-Control-Request-Method', 'GET');

      expect(response.headers['access-control-allow-origin']).toBeTruthy();
    });

    it('should include CORS headers in actual requests', async () => {
      const response = await request(app)
        .get('/api/properties')
        .set('Origin', 'http://localhost:3002');

      expect(response.headers['access-control-allow-origin']).toBeTruthy();
    });
  });

  describe('Data Validation', () => {
    it('should return properties with valid price values', async () => {
      const response = await request(app)
        .get('/api/properties')
        .expect(200);

      const properties = response.body.data;
      properties.forEach((property: Property) => {
        expect(typeof property.price).toBe('number');
        expect(property.price).toBeGreaterThan(0);
      });
    });

    it('should return properties with valid status values', async () => {
      const response = await request(app)
        .get('/api/properties')
        .expect(200);

      const properties = response.body.data;
      const validStatuses = ['available', 'sold', 'pending'];

      properties.forEach((property: Property) => {
        expect(validStatuses).toContain(property.status);
      });
    });

    it('should return properties with required fields', async () => {
      const response = await request(app)
        .get('/api/properties')
        .expect(200);

      const properties = response.body.data;
      const requiredFields = ['id', 'title', 'image', 'price', 'status'];

      properties.forEach((property: Property) => {
        requiredFields.forEach(field => {
          expect(property).toHaveProperty(field);
          expect(property[field as keyof Property]).not.toBeNull();
          expect(property[field as keyof Property]).not.toBeUndefined();
        });
      });
    });
  });

  describe('Performance', () => {
    it('should respond within reasonable time', async () => {
      const startTime = Date.now();

      await request(app)
        .get('/api/properties')
        .expect(200);

      const endTime = Date.now();
      const responseTime = endTime - startTime;

      // Should respond within 500ms
      expect(responseTime).toBeLessThan(500);
    });

    it('should handle concurrent requests', async () => {
      const promises = Array(10).fill(null).map(() =>
        request(app).get('/api/properties').expect(200)
      );

      const responses = await Promise.all(promises);

      responses.forEach(response => {
        expect(response.body.success).toBe(true);
        expect(Array.isArray(response.body.data)).toBe(true);
      });
    });
  });
});
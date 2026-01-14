import { Router } from 'express';
import { eq } from 'drizzle-orm';
import { db } from '../models';
import { properties } from '../models/schema';
import { ApiResponse } from '@property-project/shared';

const router = Router();

// GET /api/properties
router.get('/properties', async (req, res) => {
  try {
    const allProperties = await db.select().from(properties);

    const response: ApiResponse<typeof allProperties> = {
      success: true,
      data: allProperties
    };

    res.json(response);
  } catch (error) {
    console.error('Error fetching properties:', error);
    const response: ApiResponse<null> = {
      success: false,
      error: 'Failed to fetch properties'
    };
    res.status(500).json(response);
  }
});

// GET /api/properties/:id
router.get('/properties/:id', async (req, res) => {
  try {
    const id = parseInt(req.params.id);

    if (isNaN(id)) {
      const response: ApiResponse<null> = {
        success: false,
        error: 'Invalid property ID'
      };
      return res.status(400).json(response);
    }

    const property = await db.select().from(properties).where(eq(properties.id, id));

    if (property.length === 0) {
      const response: ApiResponse<null> = {
        success: false,
        error: 'Property not found'
      };
      return res.status(404).json(response);
    }

    const response: ApiResponse<typeof property[0]> = {
      success: true,
      data: property[0]
    };

    res.json(response);
  } catch (error) {
    console.error('Error fetching property:', error);
    const response: ApiResponse<null> = {
      success: false,
      error: 'Failed to fetch property'
    };
    res.status(500).json(response);
  }
});

// POST /api/properties
router.post('/properties', async (req, res) => {
  try {
    const { title, image, price, status, description, location } = req.body;

    // Basic validation
    if (!title || !image || !price) {
      const response: ApiResponse<null> = {
        success: false,
        error: 'Title, image, and price are required'
      };
      return res.status(400).json(response);
    }

    const newProperty = await db.insert(properties).values({
      title,
      image,
      price,
      status: status || 'available',
      description,
      location
    });

    const response: ApiResponse<typeof newProperty> = {
      success: true,
      data: newProperty
    };

    res.status(201).json(response);
  } catch (error) {
    console.error('Error creating property:', error);
    const response: ApiResponse<null> = {
      success: false,
      error: 'Failed to create property'
    };
    res.status(500).json(response);
  }
});

// PUT /api/properties/:id
router.put('/properties/:id', async (req, res) => {
  try {
    const id = parseInt(req.params.id);
    const { title, image, price, status, description, location } = req.body;

    if (isNaN(id)) {
      const response: ApiResponse<null> = {
        success: false,
        error: 'Invalid property ID'
      };
      return res.status(400).json(response);
    }

    const updatedProperty = await db.update(properties)
      .set({
        ...(title && { title }),
        ...(image && { image }),
        ...(price && { price }),
        ...(status && { status }),
        ...(description !== undefined && { description }),
        ...(location !== undefined && { location })
      })
      .where(eq(properties.id, id));

    const response: ApiResponse<typeof updatedProperty> = {
      success: true,
      data: updatedProperty
    };

    res.json(response);
  } catch (error) {
    console.error('Error updating property:', error);
    const response: ApiResponse<null> = {
      success: false,
      error: 'Failed to update property'
    };
    res.status(500).json(response);
  }
});

// DELETE /api/properties/:id
router.delete('/properties/:id', async (req, res) => {
  try {
    const id = parseInt(req.params.id);

    if (isNaN(id)) {
      const response: ApiResponse<null> = {
        success: false,
        error: 'Invalid property ID'
      };
      return res.status(400).json(response);
    }

    await db.delete(properties).where(eq(properties.id, id));

    const response: ApiResponse<null> = {
      success: true,
      data: null
    };

    res.json(response);
  } catch (error) {
    console.error('Error deleting property:', error);
    const response: ApiResponse<null> = {
      success: false,
      error: 'Failed to delete property'
    };
    res.status(500).json(response);
  }
});

export default router;
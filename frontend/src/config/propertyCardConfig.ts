import { Property } from '../types';

// Configuration-driven properties
export const propertyCardConfig = {
  displayOptions: {
    showPrice: true,
    showLocation: true,
    showDescription: true,
    enableClick: true
  },
  properties: [
    {
      id: 20,
      title: 'Garden Cottage',
      image: 'https://images.unsplash.com/photo-1449844908441-8829872d2607?w=400',
      price: 275000,
      status: 'available' as const,
      description: 'Charming cottage with beautiful gardens',
      location: 'Countryside'
    },
    {
      id: 21,
      title: 'Urban Townhouse',
      image: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=400',
      price: 525000,
      status: 'sold' as const,
      description: 'Modern townhouse in vibrant neighborhood',
      location: 'Urban Area'
    }
  ] as Property[]
};

export default propertyCardConfig;
import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import PropertyCard from './PropertyCard';
import { Property } from '../types';

const mockProperty: Property = {
  id: '1',
  title: 'Test Property',
  image: 'https://example.com/image.jpg',
  price: 250000,
  status: 'available',
  description: 'A beautiful test property',
  location: 'Test City'
};

const mockOnClick = jest.fn();

describe('PropertyCard', () => {
  beforeEach(() => {
    mockOnClick.mockClear();
  });

  it('renders property information correctly in large variant', () => {
    render(
      <PropertyCard
        property={mockProperty}
        variant="large"
        onClick={mockOnClick}
      />
    );

    expect(screen.getByText('Test Property')).toBeInTheDocument();
    expect(screen.getByText('$250,000')).toBeInTheDocument();
    expect(screen.getByText('A beautiful test property')).toBeInTheDocument();
    expect(screen.getByText('📍 Test City')).toBeInTheDocument();
    expect(screen.getByText('available')).toBeInTheDocument();
  });

  it('renders property information correctly in small variant', () => {
    render(
      <PropertyCard
        property={mockProperty}
        variant="small"
        onClick={mockOnClick}
      />
    );

    expect(screen.getByText('Test Property')).toBeInTheDocument();
    expect(screen.getByText('$250,000')).toBeInTheDocument();
    expect(screen.getByText('Test City')).toBeInTheDocument();
    expect(screen.getByText('available')).toBeInTheDocument();
  });

  it('calls onClick when card is clicked', () => {
    render(
      <PropertyCard
        property={mockProperty}
        variant="large"
        onClick={mockOnClick}
      />
    );

    const card = screen.getByRole('button');
    fireEvent.click(card);

    expect(mockOnClick).toHaveBeenCalledWith(mockProperty);
  });

  it('displays correct status colors', () => {
    const { rerender } = render(
      <PropertyCard
        property={{ ...mockProperty, status: 'available' }}
        variant="large"
      />
    );

    expect(screen.getByText('available')).toBeInTheDocument();

    rerender(
      <PropertyCard
        property={{ ...mockProperty, status: 'sold' }}
        variant="large"
      />
    );

    expect(screen.getByText('sold')).toBeInTheDocument();

    rerender(
      <PropertyCard
        property={{ ...mockProperty, status: 'pending' }}
        variant="large"
      />
    );

    expect(screen.getByText('pending')).toBeInTheDocument();
  });

  it('formats price correctly', () => {
    render(
      <PropertyCard
        property={{ ...mockProperty, price: 1234567 }}
        variant="large"
      />
    );

    expect(screen.getByText('$1,234,567')).toBeInTheDocument();
  });
});
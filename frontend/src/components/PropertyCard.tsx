import React from 'react';
import {
  Card,
  CardContent,
  CardMedia,
  Typography,
  Chip,
  Box,
  CardActionArea
} from '@mui/material';
import { PropertyCardProps } from '../types';

// Status color mapping
const getStatusColor = (status: string) => {
  switch (status) {
    case 'available':
      return 'success';
    case 'sold':
      return 'error';
    case 'pending':
      return 'warning';
    default:
      return 'default';
  }
};

const PropertyCard: React.FC<PropertyCardProps> = ({
  property,
  variant = 'large',
  onClick
}) => {
  const { title, image, price, status, description, location } = property;

  const handleClick = () => {
    onClick?.(property);
  };

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 0,
    }).format(price);
  };

  if (variant === 'small') {
    return (
      <Card sx={{ maxWidth: 300, height: '100%' }} data-cy="property-card" data-testid="property-card">
        <CardActionArea onClick={handleClick}>
          <CardMedia
            component="img"
            height="140"
            image={image}
            alt={title}
          />
          <CardContent sx={{ pb: 1 }}>
            <Typography variant="h6" component="div" noWrap data-cy="property-title" data-testid="property-title">
              {title}
            </Typography>
            <Typography variant="body2" color="text.secondary" sx={{ mb: 1 }} data-cy="property-price" data-testid="property-price">
              {formatPrice(price)}
            </Typography>
            <Box display="flex" justifyContent="space-between" alignItems="center">
              <Chip
                label={status}
                color={getStatusColor(status)}
                size="small"
                variant="outlined"
                data-cy="property-status"
                data-testid="property-status"
              />
              {location && (
                <Typography variant="caption" color="text.secondary">
                  {location}
                </Typography>
              )}
            </Box>
          </CardContent>
        </CardActionArea>
      </Card>
    );
  }

  // Large variant (default)
  return (
    <Card sx={{ maxWidth: 400, height: '100%' }} data-cy="property-card" data-testid="property-card">
      <CardActionArea onClick={handleClick}>
        <CardMedia
          component="img"
          height="200"
          image={image}
          alt={title}
        />
        <CardContent>
          <Typography gutterBottom variant="h5" component="div" data-cy="property-title" data-testid="property-title">
            {title}
          </Typography>
          <Typography variant="h6" color="primary" sx={{ mb: 2, fontWeight: 'bold' }} data-cy="property-price" data-testid="property-price">
            {formatPrice(price)}
          </Typography>
          {description && (
            <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
              {description}
            </Typography>
          )}
          <Box display="flex" justifyContent="space-between" alignItems="center">
            <Chip
              label={status}
              color={getStatusColor(status)}
              variant="filled"
              data-cy="property-status"
              data-testid="property-status"
            />
            {location && (
              <Typography variant="body2" color="text.secondary">
                📍 {location}
              </Typography>
            )}
          </Box>
        </CardContent>
      </CardActionArea>
    </Card>
  );
};

export default PropertyCard;
import React, { useState, useEffect } from 'react';
import {
  Container,
  Grid,
  Typography,
  Box,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  SelectChangeEvent,
  Alert,
  Tabs,
  Tab,
  Paper
} from '@mui/material';
import PropertyCard from '../components/PropertyCard';
import { Property } from '../types';
import axios from 'axios';
import propertiesJson from '../data/properties.json';
import { propertyCardConfig } from '../config/propertyCardConfig';

// 1. State-driven data (initial state)
const initialStateProperties: Property[] = [
  {
    id: 100,
    title: 'Modern Downtown Apartment',
    image: 'https://images.unsplash.com/photo-1560184897-ae75f418493e?w=400',
    price: 250000,
    status: 'available',
    description: 'Beautiful modern apartment in the heart of downtown',
    location: 'Downtown'
  }
];

interface TabPanelProps {
  children?: React.ReactNode;
  index: number;
  value: number;
}

function TabPanel(props: TabPanelProps) {
  const { children, value, index, ...other } = props;

  return (
    <div
      role="tabpanel"
      hidden={value !== index}
      id={`dynamic-ui-tabpanel-${index}`}
      aria-labelledby={`dynamic-ui-tab-${index}`}
      {...other}
    >
      {value === index && <Box sx={{ pt: 3 }}>{children}</Box>}
    </div>
  );
}

const PropertyListPage: React.FC = () => {
  const [activeTab, setActiveTab] = useState(0);
  const [variant, setVariant] = useState<'small' | 'large'>('large');
  const [stateProperties, setStateProperties] = useState<Property[]>(initialStateProperties);
  const [apiProperties, setApiProperties] = useState<Property[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleTabChange = (_event: React.SyntheticEvent, newValue: number) => {
    setActiveTab(newValue);
    setError(null);

    // Load API data when switching to API tab
    if (newValue === 3 && apiProperties.length === 0) {
      loadApiProperties();
    }
  };

  const handleVariantChange = (event: SelectChangeEvent<'small' | 'large'>) => {
    setVariant(event.target.value as 'small' | 'large');
  };

  const handlePropertyClick = (property: Property) => {
    console.log('Property clicked:', property);
    alert(`Clicked on: ${property.title}`);
  };

  // Add property to state (for state-driven approach)
  const addPropertyToState = () => {
    const newProperty: Property = {
      id: Date.now(),
      title: 'New State Property',
      image: 'https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=400',
      price: 300000,
      status: 'available',
      description: 'Dynamically added property via state',
      location: 'State City'
    };
    setStateProperties([...stateProperties, newProperty]);
  };

  // Load properties from API
  const loadApiProperties = async () => {
    setLoading(true);
    setError(null);
    try {
      const response = await axios.get('http://localhost:3001/api/properties');
      setApiProperties(response.data.data || []);
    } catch (err) {
      console.error('Failed to load API properties:', err);
      setError('Failed to load properties from API. Make sure the backend is running.');
      setApiProperties([]);
    } finally {
      setLoading(false);
    }
  };

  // Get properties based on active tab
  const getCurrentProperties = (): Property[] => {
    switch (activeTab) {
      case 0: // State-driven
        return stateProperties;
      case 1: // JSON-driven
        return propertiesJson;
      case 2: // Config-driven
        return propertyCardConfig.properties;
      case 3: // API-driven
        return apiProperties;
      default:
        return [];
    }
  };

  const currentProperties = getCurrentProperties();

  return (
    <Container maxWidth="lg" sx={{ py: 4 }}>
      <Box sx={{ mb: 4 }}>
        <Typography variant="h3" component="h1" gutterBottom>
          Dynamic Property Listings
        </Typography>
        <Typography variant="body1" color="text.secondary" sx={{ mb: 3 }}>
          Explore different approaches to rendering dynamic UI
        </Typography>

        <Box sx={{ mb: 3, display: 'flex', gap: 2, flexWrap: 'wrap' }}>
          <FormControl sx={{ minWidth: 120 }}>
            <InputLabel>Card Size</InputLabel>
            <Select
              value={variant}
              label="Card Size"
              onChange={handleVariantChange}
              data-cy="card-size-select"
              data-testid="card-size-select"
            >
              <MenuItem value="small">Small</MenuItem>
              <MenuItem value="large">Large</MenuItem>
            </Select>
          </FormControl>

          {activeTab === 0 && (
            <button
              onClick={addPropertyToState}
              style={{
                padding: '8px 16px',
                backgroundColor: '#1976d2',
                color: 'white',
                border: 'none',
                borderRadius: '4px',
                cursor: 'pointer'
              }}
            >
              Add Property (State)
            </button>
          )}
        </Box>
      </Box>

      <Paper sx={{ mb: 3 }}>
        <Tabs
          value={activeTab}
          onChange={handleTabChange}
          aria-label="dynamic UI approaches"
          variant="fullWidth"
        >
          <Tab label="State-Driven" />
          <Tab label="JSON File" />
          <Tab label="Config-Driven" />
          <Tab label="API-Driven" />
        </Tabs>
      </Paper>

      <TabPanel value={activeTab} index={0}>
        <Typography variant="h6" gutterBottom>State-Driven Approach</Typography>
        <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
          Properties managed in React state. Click "Add Property" to dynamically add items.
        </Typography>
      </TabPanel>

      <TabPanel value={activeTab} index={1}>
        <Typography variant="h6" gutterBottom>JSON File Approach</Typography>
        <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
          Properties loaded from a static JSON file or configuration.
        </Typography>
      </TabPanel>

      <TabPanel value={activeTab} index={2}>
        <Typography variant="h6" gutterBottom>Config-Driven Approach</Typography>
        <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
          Properties defined in configuration objects for easy customization.
        </Typography>
      </TabPanel>

      <TabPanel value={activeTab} index={3}>
        <Typography variant="h6" gutterBottom>API-Driven Approach</Typography>
        <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
          Properties fetched from a backend API endpoint.
        </Typography>
      </TabPanel>

      {error && (
        <Alert severity="error" sx={{ mb: 3 }}>
          {error}
        </Alert>
      )}

      {loading ? (
        <Alert severity="info" sx={{ mt: 4 }}>
          Loading properties from API...
        </Alert>
      ) : currentProperties.length === 0 ? (
        <Alert severity="info" sx={{ mt: 4 }}>
          No properties available at the moment.
        </Alert>
      ) : (
        <Grid container spacing={3}>
          {currentProperties.map((property) => (
            <Grid item xs={12} sm={6} md={4} key={property.id}>
              <PropertyCard
                property={property}
                variant={variant}
                onClick={handlePropertyClick}
              />
            </Grid>
          ))}
        </Grid>
      )}
    </Container>
  );
};

export default PropertyListPage;
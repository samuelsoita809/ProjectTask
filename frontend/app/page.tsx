"use client";

import React from 'react';
import { Container, Box, Typography } from '@mui/material';
import dynamic from 'next/dynamic';

// Dynamically import the main component with SSR disabled to avoid hydration issues
const PropertyListPageClient = dynamic(() => import('../src/components/PropertyListPage'), {
  ssr: false,
  loading: () => (
    <Container maxWidth="lg" sx={{ py: 4 }}>
      <Box sx={{ mb: 4, display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '200px' }}>
        <Typography variant="h5">Loading Property Listings...</Typography>
      </Box>
    </Container>
  )
});

export default function Home() {
  return <PropertyListPageClient />;
}
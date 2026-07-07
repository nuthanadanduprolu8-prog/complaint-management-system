import React from 'react';
import { Box, Typography, Button } from '@mui/material';
import { Link as RouterLink } from 'react-router-dom';
import SearchOffRoundedIcon from '@mui/icons-material/SearchOffRounded';

// 404 Not Found
const NotFoundPage = () => (
  <Box sx={{ minHeight: '100vh', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 2, textAlign: 'center', px: 2 }}>
    <SearchOffRoundedIcon sx={{ fontSize: 72, color: 'text.secondary' }} />
    <Typography variant="h3" fontWeight={800} color="primary.main">404</Typography>
    <Typography variant="h6" fontWeight={700}>Page Not Found</Typography>
    <Typography color="text.secondary" sx={{ maxWidth: 380 }}>
      The page you're looking for doesn't exist or may have been moved.
    </Typography>
    <Button variant="contained" component={RouterLink} to="/">Go Home</Button>
  </Box>
);

export default NotFoundPage;

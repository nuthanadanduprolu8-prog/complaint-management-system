import React from 'react';
import { Box, Typography, Button } from '@mui/material';
import { Link as RouterLink } from 'react-router-dom';
import LockRoundedIcon from '@mui/icons-material/LockRounded';

// 403 Forbidden
const UnauthorizedPage = () => (
  <Box sx={{ minHeight: '100vh', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 2, textAlign: 'center', px: 2 }}>
    <LockRoundedIcon sx={{ fontSize: 72, color: 'text.secondary' }} />
    <Typography variant="h3" fontWeight={800} color="primary.main">403</Typography>
    <Typography variant="h6" fontWeight={700}>Access Denied</Typography>
    <Typography color="text.secondary" sx={{ maxWidth: 380 }}>
      You don't have permission to view this page. If you think this is a mistake, contact your administrator.
    </Typography>
    <Button variant="contained" component={RouterLink} to="/">Go Home</Button>
  </Box>
);

export default UnauthorizedPage;

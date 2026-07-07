import React from 'react';
import { Box, Typography, Button, Stack } from '@mui/material';
import { useNavigate, Link as RouterLink } from 'react-router-dom';
import ErrorOutlineRoundedIcon from '@mui/icons-material/ErrorOutlineRounded';

// 500 Internal Server Error - shown by ErrorBoundary or manual navigation on unrecoverable errors
const ServerErrorPage = () => {
  const navigate = useNavigate();
  return (
    <Box sx={{ minHeight: '100vh', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 2, textAlign: 'center', px: 2 }}>
      <ErrorOutlineRoundedIcon sx={{ fontSize: 72, color: 'error.main' }} />
      <Typography variant="h3" fontWeight={800} color="primary.main">500</Typography>
      <Typography variant="h6" fontWeight={700}>Something Went Wrong</Typography>
      <Typography color="text.secondary" sx={{ maxWidth: 380 }}>
        An unexpected error occurred on our end. Please try again, or head back to the homepage.
      </Typography>
      <Stack direction="row" spacing={2}>
        <Button variant="outlined" onClick={() => navigate(0)}>Retry</Button>
        <Button variant="contained" component={RouterLink} to="/">Go Home</Button>
      </Stack>
    </Box>
  );
};

export default ServerErrorPage;

import React from 'react';
import { Box, CircularProgress, Typography } from '@mui/material';
import ReportProblemRoundedIcon from '@mui/icons-material/ReportProblemRounded';

// Full-screen loader shown while auth/session bootstraps on first load
const LoadingScreen = () => (
  <Box
    sx={{
      minHeight: '100vh',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      gap: 2,
      bgcolor: 'background.default',
    }}
  >
    <ReportProblemRoundedIcon color="primary" sx={{ fontSize: 40 }} />
    <CircularProgress size={28} />
    <Typography variant="body2" color="text.secondary">Loading ComplaintDesk...</Typography>
  </Box>
);

export default LoadingScreen;

import React from 'react';
import { Link as RouterLink, useNavigate } from 'react-router-dom';
import { AppBar, Toolbar, Typography, Button, Box, Stack } from '@mui/material';
import ReportProblemRoundedIcon from '@mui/icons-material/ReportProblemRounded';
import useAuth from '../hooks/useAuth';

const roleHome = { USER: '/dashboard', AGENT: '/agent', ADMIN: '/admin' };

const PublicNavbar = () => {
  const { user } = useAuth();
  const navigate = useNavigate();

  return (
    <AppBar position="sticky" color="primary" elevation={2}>
      <Toolbar sx={{ maxWidth: 1200, width: '100%', mx: 'auto' }}>
        <Stack direction="row" alignItems="center" spacing={1} sx={{ flexGrow: 1 }}>
          <ReportProblemRoundedIcon />
          <Typography
            variant="h6"
            component={RouterLink}
            to="/"
            sx={{ textDecoration: 'none', color: 'inherit', fontWeight: 700 }}
          >
            ComplaintDesk
          </Typography>
        </Stack>
        <Box>
          {user ? (
            <Button color="inherit" variant="outlined" onClick={() => navigate(roleHome[user.role] || '/')}>
              Go to Dashboard
            </Button>
          ) : (
            <Stack direction="row" spacing={1.5}>
              <Button color="inherit" component={RouterLink} to="/login">
                Login
              </Button>
              <Button
                variant="contained"
                color="secondary"
                component={RouterLink}
                to="/register"
              >
                Get Started
              </Button>
            </Stack>
          )}
        </Box>
      </Toolbar>
    </AppBar>
  );
};

export default PublicNavbar;

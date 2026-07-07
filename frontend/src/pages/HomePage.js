import React from 'react';
import { Link as RouterLink } from 'react-router-dom';
import { Box, Container, Typography, Button, Grid, Card, CardContent, Stack } from '@mui/material';
import AssignmentTurnedInRoundedIcon from '@mui/icons-material/AssignmentTurnedInRounded';
import SupportAgentRoundedIcon from '@mui/icons-material/SupportAgentRounded';
import InsightsRoundedIcon from '@mui/icons-material/InsightsRounded';
import ForumRoundedIcon from '@mui/icons-material/ForumRounded';
import PublicNavbar from '../layouts/PublicNavbar';

const FEATURES = [
  {
    icon: <AssignmentTurnedInRoundedIcon fontSize="large" color="primary" />,
    title: 'Easy Complaint Registration',
    text: 'Submit complaints in seconds with category, priority, and attachment support.',
  },
  {
    icon: <SupportAgentRoundedIcon fontSize="large" color="primary" />,
    title: 'Dedicated Agent Support',
    text: 'Every complaint is routed to a dedicated agent who owns it end-to-end.',
  },
  {
    icon: <ForumRoundedIcon fontSize="large" color="primary" />,
    title: 'Real-Time Chat',
    text: 'Chat directly with your assigned agent and get instant status updates.',
  },
  {
    icon: <InsightsRoundedIcon fontSize="large" color="primary" />,
    title: 'Transparent Tracking',
    text: 'Track your complaint through every stage: Submitted, Assigned, In Progress, Resolved, Closed.',
  },
];

const HomePage = () => {
  return (
    <Box>
      <PublicNavbar />

      <Box sx={{ bgcolor: 'primary.main', color: '#fff', py: { xs: 8, md: 12 } }}>
        <Container maxWidth="md" sx={{ textAlign: 'center' }}>
          <Typography variant="h3" fontWeight={800} gutterBottom>
            Complaint Resolution, Simplified.
          </Typography>
          <Typography variant="h6" sx={{ opacity: 0.85, mb: 4, fontWeight: 400 }}>
            Register, track, and resolve complaints with a modern, transparent, and secure platform
            built for users, support agents, and administrators.
          </Typography>
          <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2} justifyContent="center">
            <Button
              size="large"
              variant="contained"
              color="secondary"
              component={RouterLink}
              to="/register"
            >
              Register a Complaint
            </Button>
            <Button
              size="large"
              variant="outlined"
              color="inherit"
              component={RouterLink}
              to="/login"
              sx={{ borderColor: 'rgba(255,255,255,0.6)' }}
            >
              Sign In
            </Button>
          </Stack>
        </Container>
      </Box>

      <Container maxWidth="lg" sx={{ py: { xs: 6, md: 10 } }}>
        <Typography variant="h4" textAlign="center" fontWeight={700} gutterBottom>
          Why ComplaintDesk?
        </Typography>
        <Typography variant="body1" textAlign="center" color="text.secondary" sx={{ mb: 6 }}>
          Everything you need to manage the full complaint lifecycle in one place.
        </Typography>
        <Grid container spacing={3}>
          {FEATURES.map((f) => (
            <Grid item xs={12} sm={6} md={3} key={f.title}>
              <Card sx={{ height: '100%', textAlign: 'center', p: 2 }}>
                <CardContent>
                  {f.icon}
                  <Typography variant="h6" sx={{ mt: 2, mb: 1 }}>
                    {f.title}
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    {f.text}
                  </Typography>
                </CardContent>
              </Card>
            </Grid>
          ))}
        </Grid>
      </Container>

      <Box sx={{ bgcolor: '#eef2f7', py: 4 }}>
        <Container maxWidth="lg">
          <Typography variant="body2" color="text.secondary" textAlign="center">
            © {new Date().getFullYear()} ComplaintDesk — Online Complaint Registration and Management System
          </Typography>
        </Container>
      </Box>
    </Box>
  );
};

export default HomePage;

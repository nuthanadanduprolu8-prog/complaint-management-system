import React, { useEffect, useState } from 'react';
import {
  Box,
  Typography,
  Paper,
  Grid,
  Card,
  CardContent,
  Avatar,
  Chip,
  Stack,
} from '@mui/material';
import { toast } from 'react-toastify';
import { getAgentsWithWorkload } from '../../services/adminService';

const ManageAgentsPage = () => {
  const [agents, setAgents] = useState([]);

  useEffect(() => {
    const fetchAgents = async () => {
      try {
        const res = await getAgentsWithWorkload();
        setAgents(res.data.agents);
      } catch (err) {
        toast.error('Failed to load agents');
      }
    };
    fetchAgents();
  }, []);

  return (
    <Box>
      <Typography variant="h5" fontWeight={700} sx={{ mb: 3 }}>Manage Agents</Typography>

      {agents.length === 0 && (
        <Paper variant="outlined" sx={{ p: 4, textAlign: 'center' }}>
          <Typography color="text.secondary">
            No agents yet. Create one from the "Manage Users" page.
          </Typography>
        </Paper>
      )}

      <Grid container spacing={3}>
        {agents.map((agent) => (
          <Grid item xs={12} sm={6} md={4} key={agent._id}>
            <Card>
              <CardContent>
                <Stack direction="row" spacing={2} alignItems="center" sx={{ mb: 2 }}>
                  <Avatar sx={{ bgcolor: 'primary.main' }}>{agent.name.charAt(0)}</Avatar>
                  <Box>
                    <Typography fontWeight={600}>{agent.name}</Typography>
                    <Typography variant="body2" color="text.secondary">{agent.email}</Typography>
                  </Box>
                </Stack>
                <Stack direction="row" spacing={1}>
                  <Chip label={`Active: ${agent.activeComplaints}`} color="warning" size="small" />
                  <Chip label={`Resolved: ${agent.resolvedComplaints}`} color="success" size="small" />
                  <Chip label={agent.isActive ? 'Active' : 'Inactive'} size="small" variant="outlined" />
                </Stack>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>
    </Box>
  );
};

export default ManageAgentsPage;

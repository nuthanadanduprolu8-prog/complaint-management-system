import React, { useEffect, useState } from 'react';
import { Box, Grid, Typography, Paper } from '@mui/material';
import AssignmentRoundedIcon from '@mui/icons-material/AssignmentRounded';
import AutorenewRoundedIcon from '@mui/icons-material/AutorenewRounded';
import CheckCircleRoundedIcon from '@mui/icons-material/CheckCircleRounded';
import { toast } from 'react-toastify';
import StatCard from '../components/StatCard';
import ComplaintTable from '../components/ComplaintTable';
import { getAssignedComplaints } from '../services/complaintService';

const AgentDashboard = () => {
  const [complaints, setComplaints] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const res = await getAssignedComplaints();
        setComplaints(res.data.complaints);
      } catch (err) {
        toast.error('Failed to load assigned complaints');
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  const active = complaints.filter((c) => ['Assigned', 'In Progress'].includes(c.status)).length;
  const inProgress = complaints.filter((c) => c.status === 'In Progress').length;
  const resolved = complaints.filter((c) => ['Resolved', 'Closed'].includes(c.status)).length;

  return (
    <Box>
      <Typography variant="h5" fontWeight={700} sx={{ mb: 3 }}>Agent Dashboard</Typography>

      <Grid container spacing={3} sx={{ mb: 4 }}>
        <Grid item xs={12} sm={4}>
          <StatCard icon={<AssignmentRoundedIcon />} label="Assigned Complaints" value={active} color="primary.main" />
        </Grid>
        <Grid item xs={12} sm={4}>
          <StatCard icon={<AutorenewRoundedIcon />} label="Active (In Progress)" value={inProgress} color="warning.main" />
        </Grid>
        <Grid item xs={12} sm={4}>
          <StatCard icon={<CheckCircleRoundedIcon />} label="Resolved" value={resolved} color="success.main" />
        </Grid>
      </Grid>

      <Paper variant="outlined" sx={{ p: 3 }}>
        <Typography variant="h6" fontWeight={600} sx={{ mb: 2 }}>My Assigned Complaints</Typography>
        {!loading && <ComplaintTable complaints={complaints} showUser basePath="/agent/complaint" />}
      </Paper>
    </Box>
  );
};

export default AgentDashboard;

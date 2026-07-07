import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Box, Grid, Typography, Button, Paper } from '@mui/material';
import AddRoundedIcon from '@mui/icons-material/AddRounded';
import ListAltRoundedIcon from '@mui/icons-material/ListAltRounded';
import HourglassTopRoundedIcon from '@mui/icons-material/HourglassTopRounded';
import CheckCircleRoundedIcon from '@mui/icons-material/CheckCircleRounded';
import { toast } from 'react-toastify';
import StatCard from '../components/StatCard';
import ComplaintTable from '../components/ComplaintTable';
import { getMyComplaints } from '../services/complaintService';

const UserDashboard = () => {
  const navigate = useNavigate();
  const [complaints, setComplaints] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchComplaints = async () => {
    try {
      const res = await getMyComplaints();
      setComplaints(res.data.complaints);
    } catch (err) {
      toast.error('Failed to load your complaints');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchComplaints();
  }, []);

  const total = complaints.length;
  const resolved = complaints.filter((c) => ['Resolved', 'Closed'].includes(c.status)).length;
  const pending = total - resolved;

  return (
    <Box>
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3, flexWrap: 'wrap', gap: 2 }}>
        <Typography variant="h5" fontWeight={700}>My Dashboard</Typography>
        <Button
          variant="contained"
          startIcon={<AddRoundedIcon />}
          onClick={() => navigate('/dashboard/new-complaint')}
        >
          Register New Complaint
        </Button>
      </Box>

      <Grid container spacing={3} sx={{ mb: 4 }}>
        <Grid item xs={12} sm={4}>
          <StatCard icon={<ListAltRoundedIcon />} label="Total Complaints" value={total} color="primary.main" />
        </Grid>
        <Grid item xs={12} sm={4}>
          <StatCard icon={<HourglassTopRoundedIcon />} label="Pending" value={pending} color="warning.main" />
        </Grid>
        <Grid item xs={12} sm={4}>
          <StatCard icon={<CheckCircleRoundedIcon />} label="Resolved" value={resolved} color="success.main" />
        </Grid>
      </Grid>

      <Paper variant="outlined" sx={{ p: 3 }}>
        <Typography variant="h6" fontWeight={600} sx={{ mb: 2 }}>
          My Complaints
        </Typography>
        {!loading && <ComplaintTable complaints={complaints} showAgent basePath="/dashboard/complaint" />}
      </Paper>
    </Box>
  );
};

export default UserDashboard;

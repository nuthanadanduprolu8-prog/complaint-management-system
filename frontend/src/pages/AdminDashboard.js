import React, { useEffect, useState } from 'react';
import { Box, Grid, Typography, Paper } from '@mui/material';
import PeopleRoundedIcon from '@mui/icons-material/PeopleRounded';
import SupportAgentRoundedIcon from '@mui/icons-material/SupportAgentRounded';
import ListAltRoundedIcon from '@mui/icons-material/ListAltRounded';
import CheckCircleRoundedIcon from '@mui/icons-material/CheckCircleRounded';
import HourglassTopRoundedIcon from '@mui/icons-material/HourglassTopRounded';
import { Bar, Line } from 'react-chartjs-2';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  LineElement,
  PointElement,
  Title,
  Tooltip,
  Legend,
} from 'chart.js';
import { toast } from 'react-toastify';
import StatCard from '../components/StatCard';
import {
  getSummary,
  getCategoryDistribution,
  getMonthlyTrends,
} from '../services/analyticsService';

ChartJS.register(CategoryScale, LinearScale, BarElement, LineElement, PointElement, Title, Tooltip, Legend);

const MONTH_LABELS = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];

const AdminDashboard = () => {
  const [summary, setSummary] = useState(null);
  const [distribution, setDistribution] = useState([]);
  const [trends, setTrends] = useState([]);

  useEffect(() => {
    const fetchAll = async () => {
      try {
        const [s, d, t] = await Promise.all([
          getSummary(),
          getCategoryDistribution(),
          getMonthlyTrends(),
        ]);
        setSummary(s.data);
        setDistribution(d.data.distribution);
        setTrends(t.data.trends);
      } catch (err) {
        toast.error('Failed to load analytics');
      }
    };
    fetchAll();
  }, []);

  const barData = {
    labels: distribution.map((d) => d.category),
    datasets: [
      {
        label: 'Complaints',
        data: distribution.map((d) => d.count),
        backgroundColor: '#1e3a5f',
        borderRadius: 6,
      },
    ],
  };

  const lineData = {
    labels: trends.map((t) => `${MONTH_LABELS[t._id.month - 1]} ${t._id.year}`),
    datasets: [
      {
        label: 'Complaints Filed',
        data: trends.map((t) => t.count),
        borderColor: '#e07a2c',
        backgroundColor: 'rgba(224, 122, 44, 0.15)',
        fill: true,
        tension: 0.35,
      },
    ],
  };

  return (
    <Box>
      <Typography variant="h5" fontWeight={700} sx={{ mb: 3 }}>Admin Dashboard</Typography>

      <Grid container spacing={3} sx={{ mb: 4 }}>
        <Grid item xs={12} sm={6} md={2.4}>
          <StatCard icon={<PeopleRoundedIcon />} label="Total Users" value={summary?.totalUsers ?? '-'} color="primary.main" />
        </Grid>
        <Grid item xs={12} sm={6} md={2.4}>
          <StatCard icon={<SupportAgentRoundedIcon />} label="Total Agents" value={summary?.totalAgents ?? '-'} color="secondary.main" />
        </Grid>
        <Grid item xs={12} sm={6} md={2.4}>
          <StatCard icon={<ListAltRoundedIcon />} label="Total Complaints" value={summary?.totalComplaints ?? '-'} color="#5f6b7a" />
        </Grid>
        <Grid item xs={12} sm={6} md={2.4}>
          <StatCard icon={<CheckCircleRoundedIcon />} label="Resolved" value={summary?.resolvedComplaints ?? '-'} color="success.main" />
        </Grid>
        <Grid item xs={12} sm={6} md={2.4}>
          <StatCard icon={<HourglassTopRoundedIcon />} label="Pending" value={summary?.pendingComplaints ?? '-'} color="warning.main" />
        </Grid>
      </Grid>

      <Grid container spacing={3}>
        <Grid item xs={12} md={6}>
          <Paper variant="outlined" sx={{ p: 3, height: '100%' }}>
            <Typography variant="h6" fontWeight={600} sx={{ mb: 2 }}>Complaint Category Distribution</Typography>
            <Bar data={barData} options={{ responsive: true, plugins: { legend: { display: false } } }} />
          </Paper>
        </Grid>
        <Grid item xs={12} md={6}>
          <Paper variant="outlined" sx={{ p: 3, height: '100%' }}>
            <Typography variant="h6" fontWeight={600} sx={{ mb: 2 }}>Monthly Complaint Trends</Typography>
            <Line data={lineData} options={{ responsive: true, plugins: { legend: { display: false } } }} />
          </Paper>
        </Grid>
      </Grid>
    </Box>
  );
};

export default AdminDashboard;

import React, { useEffect, useState } from 'react';
import {
  Box,
  Typography,
  Paper,
  Table,
  TableHead,
  TableRow,
  TableCell,
  TableBody,
  TableContainer,
  Rating,
  Chip,
} from '@mui/material';
import { toast } from 'react-toastify';
import { getAgentPerformance } from '../../services/analyticsService';

const AnalyticsPage = () => {
  const [performance, setPerformance] = useState([]);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const res = await getAgentPerformance();
        setPerformance(res.data.performance);
      } catch (err) {
        toast.error('Failed to load agent performance');
      }
    };
    fetchData();
  }, []);

  return (
    <Box>
      <Typography variant="h5" fontWeight={700} sx={{ mb: 3 }}>Agent Performance Analytics</Typography>

      <Paper variant="outlined">
        <TableContainer>
          <Table>
            <TableHead>
              <TableRow sx={{ bgcolor: '#f4f6f9' }}>
                <TableCell><strong>Agent</strong></TableCell>
                <TableCell><strong>Active</strong></TableCell>
                <TableCell><strong>Resolved</strong></TableCell>
                <TableCell><strong>Avg. Rating</strong></TableCell>
                <TableCell><strong>Feedback Count</strong></TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {performance.map((p) => (
                <TableRow key={p.agentId} hover>
                  <TableCell>
                    <Typography fontWeight={600}>{p.name}</Typography>
                    <Typography variant="body2" color="text.secondary">{p.email}</Typography>
                  </TableCell>
                  <TableCell><Chip label={p.activeCount} color="warning" size="small" /></TableCell>
                  <TableCell><Chip label={p.resolvedCount} color="success" size="small" /></TableCell>
                  <TableCell>
                    {p.avgRating ? (
                      <Rating value={p.avgRating} precision={0.1} readOnly size="small" />
                    ) : (
                      <Typography variant="body2" color="text.secondary">No ratings yet</Typography>
                    )}
                  </TableCell>
                  <TableCell>{p.feedbackCount}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TableContainer>
      </Paper>
    </Box>
  );
};

export default AnalyticsPage;

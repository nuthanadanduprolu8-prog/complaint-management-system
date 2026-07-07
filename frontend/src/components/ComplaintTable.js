import React from 'react';
import {
  Table,
  TableHead,
  TableRow,
  TableCell,
  TableBody,
  TableContainer,
  Paper,
  IconButton,
  Typography,
  Box,
} from '@mui/material';
import VisibilityRoundedIcon from '@mui/icons-material/VisibilityRounded';
import { useNavigate } from 'react-router-dom';
import StatusChip from './StatusChip';
import PriorityChip from './PriorityChip';
import EmptyState from './EmptyState';
import { formatDate } from '../utils/formatDate';

// Shared complaint list table used on User, Agent, and Admin dashboards
const ComplaintTable = ({ complaints, showUser = false, showAgent = false, basePath }) => {
  const navigate = useNavigate();

  if (!complaints || complaints.length === 0) {
    return (
      <EmptyState
        title="No complaints to display yet"
        description="Once complaints are submitted, they'll show up here."
      />
    );
  }

  return (
    <TableContainer component={Paper} variant="outlined">
      <Table>
        <TableHead>
          <TableRow sx={{ bgcolor: '#f4f6f9' }}>
            <TableCell><strong>Title</strong></TableCell>
            <TableCell><strong>Category</strong></TableCell>
            <TableCell><strong>Priority</strong></TableCell>
            {showUser && <TableCell><strong>Submitted By</strong></TableCell>}
            {showAgent && <TableCell><strong>Assigned Agent</strong></TableCell>}
            <TableCell><strong>Status</strong></TableCell>
            <TableCell><strong>Created</strong></TableCell>
            <TableCell align="center"><strong>Actions</strong></TableCell>
          </TableRow>
        </TableHead>
        <TableBody>
          {complaints.map((c) => (
            <TableRow key={c._id} hover>
              <TableCell sx={{ maxWidth: 220 }}>
                <Typography variant="body2" fontWeight={600} noWrap>
                  {c.title}
                </Typography>
              </TableCell>
              <TableCell>{c.category}</TableCell>
              <TableCell><PriorityChip priority={c.priority} /></TableCell>
              {showUser && <TableCell>{c.user?.name || '-'}</TableCell>}
              {showAgent && <TableCell>{c.assignedAgent?.name || 'Unassigned'}</TableCell>}
              <TableCell><StatusChip status={c.status} /></TableCell>
              <TableCell>{formatDate(c.createdAt)}</TableCell>
              <TableCell align="center">
                <IconButton size="small" color="primary" onClick={() => navigate(`${basePath}/${c._id}`)}>
                  <VisibilityRoundedIcon fontSize="small" />
                </IconButton>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </TableContainer>
  );
};

export default ComplaintTable;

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
  MenuItem,
  Select,
  Stack,
  IconButton,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
} from '@mui/material';
import VisibilityRoundedIcon from '@mui/icons-material/VisibilityRounded';
import AssignmentIndRoundedIcon from '@mui/icons-material/AssignmentIndRounded';
import { useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import StatusChip from '../../components/StatusChip';
import PriorityChip from '../../components/PriorityChip';
import { getAllComplaints } from '../../services/complaintService';
import { getAgentsWithWorkload, assignComplaint } from '../../services/adminService';
import { formatDate } from '../../utils/formatDate';

const AllComplaintsPage = () => {
  const navigate = useNavigate();
  const [complaints, setComplaints] = useState([]);
  const [agents, setAgents] = useState([]);
  const [statusFilter, setStatusFilter] = useState('');
  const [assignTarget, setAssignTarget] = useState(null);
  const [selectedAgent, setSelectedAgent] = useState('');

  const fetchComplaints = async () => {
    try {
      const res = await getAllComplaints(statusFilter ? { status: statusFilter } : {});
      setComplaints(res.data.complaints);
    } catch (err) {
      toast.error('Failed to load complaints');
    }
  };

  const fetchAgents = async () => {
    try {
      const res = await getAgentsWithWorkload();
      setAgents(res.data.agents);
    } catch (err) {
      // silent - assignment dialog will just show no agents
    }
  };

  useEffect(() => {
    fetchComplaints();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [statusFilter]);

  useEffect(() => { fetchAgents(); }, []);

  const handleAssign = async () => {
    if (!selectedAgent) return;
    try {
      await assignComplaint(assignTarget._id, selectedAgent);
      toast.success('Agent assigned successfully');
      setAssignTarget(null);
      setSelectedAgent('');
      fetchComplaints();
    } catch (err) {
      toast.error(err.response?.data?.message || 'Assignment failed');
    }
  };

  return (
    <Box>
      <Stack direction="row" justifyContent="space-between" alignItems="center" sx={{ mb: 3 }} flexWrap="wrap" gap={2}>
        <Typography variant="h5" fontWeight={700}>All Complaints</Typography>
        <Select
          size="small"
          displayEmpty
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
          sx={{ minWidth: 180 }}
        >
          <MenuItem value="">All Statuses</MenuItem>
          {['Submitted', 'Assigned', 'In Progress', 'Resolved', 'Closed'].map((s) => (
            <MenuItem key={s} value={s}>{s}</MenuItem>
          ))}
        </Select>
      </Stack>

      <Paper variant="outlined">
        <TableContainer>
          <Table>
            <TableHead>
              <TableRow sx={{ bgcolor: '#f4f6f9' }}>
                <TableCell><strong>Title</strong></TableCell>
                <TableCell><strong>User</strong></TableCell>
                <TableCell><strong>Category</strong></TableCell>
                <TableCell><strong>Priority</strong></TableCell>
                <TableCell><strong>Status</strong></TableCell>
                <TableCell><strong>Agent</strong></TableCell>
                <TableCell><strong>Created</strong></TableCell>
                <TableCell align="center"><strong>Actions</strong></TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {complaints.map((c) => (
                <TableRow key={c._id} hover>
                  <TableCell sx={{ maxWidth: 200 }}>{c.title}</TableCell>
                  <TableCell>{c.user?.name}</TableCell>
                  <TableCell>{c.category}</TableCell>
                  <TableCell><PriorityChip priority={c.priority} /></TableCell>
                  <TableCell><StatusChip status={c.status} /></TableCell>
                  <TableCell>{c.assignedAgent?.name || 'Unassigned'}</TableCell>
                  <TableCell>{formatDate(c.createdAt)}</TableCell>
                  <TableCell align="center">
                    <IconButton size="small" color="primary" onClick={() => navigate(`/admin/complaints/${c._id}`)}>
                      <VisibilityRoundedIcon fontSize="small" />
                    </IconButton>
                    <IconButton
                      size="small"
                      color="secondary"
                      onClick={() => {
                        setAssignTarget(c);
                        setSelectedAgent(c.assignedAgent?._id || '');
                      }}
                    >
                      <AssignmentIndRoundedIcon fontSize="small" />
                    </IconButton>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TableContainer>
      </Paper>

      <Dialog open={Boolean(assignTarget)} onClose={() => setAssignTarget(null)} fullWidth maxWidth="xs">
        <DialogTitle>Assign Agent</DialogTitle>
        <DialogContent>
          <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
            Assigning: <strong>{assignTarget?.title}</strong>
          </Typography>
          <Select fullWidth value={selectedAgent} onChange={(e) => setSelectedAgent(e.target.value)} displayEmpty>
            <MenuItem value="" disabled>Select an agent</MenuItem>
            {agents.map((a) => (
              <MenuItem key={a._id} value={a._id}>
                {a.name} ({a.activeComplaints} active)
              </MenuItem>
            ))}
          </Select>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setAssignTarget(null)}>Cancel</Button>
          <Button variant="contained" onClick={handleAssign}>Assign</Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
};

export default AllComplaintsPage;

import React, { useEffect, useState, useCallback } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import {
  Box,
  Paper,
  Typography,
  Grid,
  Stepper,
  Step,
  StepLabel,
  TextField,
  MenuItem,
  Button,
  Divider,
  Stack,
  CircularProgress,
} from '@mui/material';
import { toast } from 'react-toastify';
import StatusChip from '../components/StatusChip';
import PriorityChip from '../components/PriorityChip';
import ChatBox from '../components/ChatBox';
import useAuth from '../hooks/useAuth';
import { getComplaintById, updateComplaint } from '../services/complaintService';
import { submitFeedback, getFeedback } from '../services/feedbackService';
import { formatDate } from '../utils/formatDate';

const STATUS_STEPS = ['Submitted', 'Assigned', 'In Progress', 'Resolved', 'Closed'];

const ComplaintDetailsPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();
  const [complaint, setComplaint] = useState(null);
  const [loading, setLoading] = useState(true);
  const [statusDraft, setStatusDraft] = useState('');
  const [notesDraft, setNotesDraft] = useState('');
  const [feedback, setFeedback] = useState(null);
  const [ratingDraft, setRatingDraft] = useState(5);
  const [commentDraft, setCommentDraft] = useState('');

  const isOwner = complaint && user._id === (complaint.user?._id || complaint.user);
  const isAssignedAgent =
    complaint && complaint.assignedAgent && user._id === complaint.assignedAgent._id;
  const canManage = user.role === 'ADMIN' || isAssignedAgent;
  const canGiveFeedback =
    isOwner && ['Resolved', 'Closed'].includes(complaint?.status) && !feedback;

  const fetchComplaint = useCallback(async () => {
    try {
      const res = await getComplaintById(id);
      setComplaint(res.data.complaint);
      setStatusDraft(res.data.complaint.status);
      setNotesDraft(res.data.complaint.resolutionNotes || '');
    } catch (err) {
      toast.error('Failed to load complaint');
      navigate(-1);
    } finally {
      setLoading(false);
    }
  }, [id, navigate]);

  const fetchFeedback = useCallback(async () => {
    try {
      const res = await getFeedback(id);
      setFeedback(res.data.feedback);
    } catch (err) {
      // No feedback yet - not an error condition
    }
  }, [id]);

  useEffect(() => {
    fetchComplaint();
    fetchFeedback();
  }, [fetchComplaint, fetchFeedback]);

  const handleUpdate = async () => {
    try {
      await updateComplaint(id, { status: statusDraft, resolutionNotes: notesDraft });
      toast.success('Complaint updated');
      fetchComplaint();
    } catch (err) {
      toast.error(err.response?.data?.message || 'Update failed');
    }
  };

  const handleFeedbackSubmit = async () => {
    try {
      await submitFeedback({ complaintId: id, rating: ratingDraft, comment: commentDraft });
      toast.success('Thank you for your feedback!');
      fetchComplaint();
      fetchFeedback();
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to submit feedback');
    }
  };

  if (loading || !complaint) {
    return (
      <Box sx={{ display: 'flex', justifyContent: 'center', py: 8 }}>
        <CircularProgress />
      </Box>
    );
  }

  const activeStep = STATUS_STEPS.indexOf(complaint.status);

  return (
    <Box>
      <Button onClick={() => navigate(-1)} sx={{ mb: 2 }}>&larr; Back</Button>

      <Grid container spacing={3}>
        <Grid item xs={12} md={7}>
          <Paper variant="outlined" sx={{ p: 3, mb: 3 }}>
            <Stack direction="row" justifyContent="space-between" alignItems="flex-start" flexWrap="wrap" gap={1}>
              <Box>
                <Typography variant="h6" fontWeight={700}>{complaint.title}</Typography>
                <Typography variant="body2" color="text.secondary">
                  Filed on {formatDate(complaint.createdAt)}
                </Typography>
              </Box>
              <Stack direction="row" spacing={1}>
                <StatusChip status={complaint.status} />
                <PriorityChip priority={complaint.priority} />
              </Stack>
            </Stack>

            <Divider sx={{ my: 2 }} />

            <Stepper activeStep={activeStep} alternativeLabel sx={{ mb: 3 }}>
              {STATUS_STEPS.map((s) => (
                <Step key={s}><StepLabel>{s}</StepLabel></Step>
              ))}
            </Stepper>

            <Typography variant="subtitle2" color="text.secondary">Category</Typography>
            <Typography variant="body2" sx={{ mb: 2 }}>{complaint.category}</Typography>

            <Typography variant="subtitle2" color="text.secondary">Description</Typography>
            <Typography variant="body2" sx={{ mb: 2 }}>{complaint.description}</Typography>

            <Typography variant="subtitle2" color="text.secondary">Submitted By</Typography>
            <Typography variant="body2" sx={{ mb: 2 }}>{complaint.user?.name} ({complaint.user?.email})</Typography>

            <Typography variant="subtitle2" color="text.secondary">Assigned Agent</Typography>
            <Typography variant="body2" sx={{ mb: 2 }}>
              {complaint.assignedAgent?.name || 'Not yet assigned'}
            </Typography>

            {complaint.resolutionNotes && (
              <>
                <Typography variant="subtitle2" color="text.secondary">Resolution Notes</Typography>
                <Typography variant="body2" sx={{ mb: 2 }}>{complaint.resolutionNotes}</Typography>
              </>
            )}
          </Paper>

          {canManage && (
            <Paper variant="outlined" sx={{ p: 3, mb: 3 }}>
              <Typography variant="subtitle1" fontWeight={600} sx={{ mb: 2 }}>
                Update Complaint
              </Typography>
              <TextField
                select
                fullWidth
                label="Status"
                value={statusDraft}
                onChange={(e) => setStatusDraft(e.target.value)}
                sx={{ mb: 2 }}
              >
                {STATUS_STEPS.map((s) => (
                  <MenuItem key={s} value={s}>{s}</MenuItem>
                ))}
              </TextField>
              <TextField
                fullWidth
                multiline
                rows={3}
                label="Resolution Notes"
                value={notesDraft}
                onChange={(e) => setNotesDraft(e.target.value)}
                sx={{ mb: 2 }}
              />
              <Button variant="contained" onClick={handleUpdate}>Save Changes</Button>
            </Paper>
          )}

          {feedback && (
            <Paper variant="outlined" sx={{ p: 3, mb: 3 }}>
              <Typography variant="subtitle1" fontWeight={600} sx={{ mb: 1 }}>Feedback Submitted</Typography>
              <Typography variant="body2">Rating: {feedback.rating} / 5</Typography>
              {feedback.comment && <Typography variant="body2" sx={{ mt: 1 }}>"{feedback.comment}"</Typography>}
            </Paper>
          )}

          {canGiveFeedback && (
            <Paper variant="outlined" sx={{ p: 3 }}>
              <Typography variant="subtitle1" fontWeight={600} sx={{ mb: 2 }}>
                Rate Your Resolution Experience
              </Typography>
              <TextField
                select
                fullWidth
                label="Rating"
                value={ratingDraft}
                onChange={(e) => setRatingDraft(Number(e.target.value))}
                sx={{ mb: 2 }}
              >
                {[5, 4, 3, 2, 1].map((n) => (
                  <MenuItem key={n} value={n}>{n} Star{n > 1 ? 's' : ''}</MenuItem>
                ))}
              </TextField>
              <TextField
                fullWidth
                multiline
                rows={2}
                label="Comments (optional)"
                value={commentDraft}
                onChange={(e) => setCommentDraft(e.target.value)}
                sx={{ mb: 2 }}
              />
              <Button variant="contained" color="secondary" onClick={handleFeedbackSubmit}>
                Submit Feedback
              </Button>
            </Paper>
          )}
        </Grid>

        <Grid item xs={12} md={5}>
          {complaint.assignedAgent ? (
            <ChatBox complaintId={complaint._id} />
          ) : (
            <Paper variant="outlined" sx={{ p: 3, textAlign: 'center' }}>
              <Typography color="text.secondary">
                Chat will be available once an agent is assigned to this complaint.
              </Typography>
            </Paper>
          )}
        </Grid>
      </Grid>
    </Box>
  );
};

export default ComplaintDetailsPage;

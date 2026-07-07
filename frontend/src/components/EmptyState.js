import React from 'react';
import { Box, Typography, Button } from '@mui/material';
import InboxRoundedIcon from '@mui/icons-material/InboxRounded';

// Reusable empty-state block for tables/lists with no data yet
const EmptyState = ({ title = 'Nothing here yet', description, actionLabel, onAction, icon }) => (
  <Box sx={{ py: 6, textAlign: 'center' }}>
    {icon || <InboxRoundedIcon sx={{ fontSize: 48, color: 'text.secondary', mb: 1 }} />}
    <Typography variant="subtitle1" fontWeight={600}>{title}</Typography>
    {description && (
      <Typography variant="body2" color="text.secondary" sx={{ mb: 2, maxWidth: 360, mx: 'auto' }}>
        {description}
      </Typography>
    )}
    {actionLabel && onAction && (
      <Button variant="contained" onClick={onAction} sx={{ mt: 1 }}>{actionLabel}</Button>
    )}
  </Box>
);

export default EmptyState;

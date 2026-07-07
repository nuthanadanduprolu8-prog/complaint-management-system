import React from 'react';
import { Chip } from '@mui/material';
import { getStatusColor } from '../utils/statusColors';

const StatusChip = ({ status, size = 'small' }) => (
  <Chip label={status} color={getStatusColor(status)} size={size} />
);

export default StatusChip;

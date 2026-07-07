import React from 'react';
import { Chip } from '@mui/material';
import { getPriorityColor } from '../utils/statusColors';

const PriorityChip = ({ priority, size = 'small' }) => (
  <Chip label={priority} color={getPriorityColor(priority)} size={size} variant="outlined" />
);

export default PriorityChip;

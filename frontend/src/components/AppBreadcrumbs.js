import React from 'react';
import { useLocation, Link as RouterLink } from 'react-router-dom';
import { Breadcrumbs, Typography, Link } from '@mui/material';

// Auto-derives a breadcrumb trail from the current URL, with a small
// override map for segments that shouldn't just be title-cased raw (ids, etc).
const LABELS = {
  dashboard: 'My Dashboard',
  agent: 'Agent Dashboard',
  admin: 'Admin Dashboard',
  users: 'Manage Users',
  agents: 'Manage Agents',
  complaints: 'All Complaints',
  complaint: 'Complaint',
  analytics: 'Analytics',
  profile: 'Profile',
  'new-complaint': 'New Complaint',
};

const isLikelyId = (segment) => /^[0-9a-fA-F]{24}$/.test(segment);

const AppBreadcrumbs = () => {
  const location = useLocation();
  const segments = location.pathname.split('/').filter(Boolean);

  if (segments.length === 0) return null;

  return (
    <Breadcrumbs sx={{ mb: 2 }}>
      <Link component={RouterLink} to="/" underline="hover" color="inherit">
        Home
      </Link>
      {segments.map((seg, idx) => {
        const path = '/' + segments.slice(0, idx + 1).join('/');
        const isLast = idx === segments.length - 1;
        const label = isLikelyId(seg) ? 'Details' : LABELS[seg] || seg;

        return isLast ? (
          <Typography key={path} color="text.primary" fontWeight={600}>
            {label}
          </Typography>
        ) : (
          <Link key={path} component={RouterLink} to={path} underline="hover" color="inherit">
            {label}
          </Link>
        );
      })}
    </Breadcrumbs>
  );
};

export default AppBreadcrumbs;

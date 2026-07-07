import React, { useState } from 'react';
import { Outlet, useNavigate, useLocation } from 'react-router-dom';
import {
  AppBar,
  Toolbar,
  Typography,
  Drawer,
  List,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  IconButton,
  Box,
  Avatar,
  Menu,
  MenuItem,
  Divider,
  Chip,
  useMediaQuery,
  InputBase,
  Tooltip,
} from '@mui/material';
import MenuIcon from '@mui/icons-material/Menu';
import ChevronLeftRoundedIcon from '@mui/icons-material/ChevronLeftRounded';
import SearchRoundedIcon from '@mui/icons-material/SearchRounded';
import LightModeRoundedIcon from '@mui/icons-material/LightModeRounded';
import DarkModeRoundedIcon from '@mui/icons-material/DarkModeRounded';
import DashboardRoundedIcon from '@mui/icons-material/DashboardRounded';
import AddCircleRoundedIcon from '@mui/icons-material/AddCircleRounded';
import ListAltRoundedIcon from '@mui/icons-material/ListAltRounded';
import PeopleRoundedIcon from '@mui/icons-material/PeopleRounded';
import SupportAgentRoundedIcon from '@mui/icons-material/SupportAgentRounded';
import BarChartRoundedIcon from '@mui/icons-material/BarChartRounded';
import PersonRoundedIcon from '@mui/icons-material/PersonRounded';
import ReportProblemRoundedIcon from '@mui/icons-material/ReportProblemRounded';
import useAuth from '../hooks/useAuth';
import useThemeMode from '../hooks/useThemeMode';
import NotificationBell from '../components/NotificationBell';
import AppBreadcrumbs from '../components/AppBreadcrumbs';

const EXPANDED_WIDTH = 250;
const COLLAPSED_WIDTH = 72;

const NAV_ITEMS = {
  USER: [
    { label: 'My Dashboard', icon: <DashboardRoundedIcon />, path: '/dashboard' },
    { label: 'New Complaint', icon: <AddCircleRoundedIcon />, path: '/dashboard/new-complaint' },
    { label: 'Profile', icon: <PersonRoundedIcon />, path: '/profile' },
  ],
  AGENT: [
    { label: 'Agent Dashboard', icon: <DashboardRoundedIcon />, path: '/agent' },
    { label: 'Profile', icon: <PersonRoundedIcon />, path: '/profile' },
  ],
  ADMIN: [
    { label: 'Admin Dashboard', icon: <DashboardRoundedIcon />, path: '/admin' },
    { label: 'Manage Users', icon: <PeopleRoundedIcon />, path: '/admin/users' },
    { label: 'Manage Agents', icon: <SupportAgentRoundedIcon />, path: '/admin/agents' },
    { label: 'All Complaints', icon: <ListAltRoundedIcon />, path: '/admin/complaints' },
    { label: 'Analytics', icon: <BarChartRoundedIcon />, path: '/admin/analytics' },
    { label: 'Profile', icon: <PersonRoundedIcon />, path: '/profile' },
  ],
};

const roleSearchTarget = { USER: '/dashboard', AGENT: '/agent', ADMIN: '/admin/complaints' };

const DashboardLayout = () => {
  const { user, logout } = useAuth();
  const { mode, toggleMode } = useThemeMode();
  const navigate = useNavigate();
  const location = useLocation();
  const isSmall = useMediaQuery('(max-width:900px)');
  const [mobileOpen, setMobileOpen] = useState(false);
  const [collapsed, setCollapsed] = useState(false);
  const [anchorEl, setAnchorEl] = useState(null);
  const [searchValue, setSearchValue] = useState('');

  if (!user) return null;

  const navItems = NAV_ITEMS[user.role] || [];
  const drawerWidth = collapsed ? COLLAPSED_WIDTH : EXPANDED_WIDTH;

  const handleSearch = (e) => {
    e.preventDefault();
    if (!searchValue.trim()) return;
    navigate(`${roleSearchTarget[user.role] || '/'}?search=${encodeURIComponent(searchValue.trim())}`);
  };

  const drawerContent = (
    <Box sx={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
      <Toolbar sx={{ gap: 1, justifyContent: collapsed ? 'center' : 'flex-start' }}>
        <ReportProblemRoundedIcon color="primary" />
        {!collapsed && (
          <Typography variant="h6" fontWeight={700} color="primary.main" noWrap>
            ComplaintDesk
          </Typography>
        )}
      </Toolbar>
      <Divider />
      <List sx={{ px: 1, pt: 1, flexGrow: 1 }}>
        {navItems.map((item) => (
          <Tooltip key={item.label} title={collapsed ? item.label : ''} placement="right">
            <ListItemButton
              selected={location.pathname === item.path}
              onClick={() => {
                navigate(item.path);
                if (isSmall) setMobileOpen(false);
              }}
              sx={{
                borderRadius: 2,
                mb: 0.5,
                justifyContent: collapsed ? 'center' : 'flex-start',
                '&.Mui-selected': {
                  bgcolor: 'primary.main',
                  color: '#fff',
                  '& .MuiListItemIcon-root': { color: '#fff' },
                },
                '&.Mui-selected:hover': { bgcolor: 'primary.dark' },
              }}
            >
              <ListItemIcon sx={{ minWidth: collapsed ? 0 : 40, justifyContent: 'center' }}>
                {item.icon}
              </ListItemIcon>
              {!collapsed && <ListItemText primary={item.label} />}
            </ListItemButton>
          </Tooltip>
        ))}
      </List>

      {/* Collapse toggle - desktop only */}
      <Box sx={{ display: { xs: 'none', md: 'flex' }, justifyContent: 'flex-end', p: 1 }}>
        <IconButton onClick={() => setCollapsed((c) => !c)} size="small">
          <ChevronLeftRoundedIcon sx={{ transform: collapsed ? 'rotate(180deg)' : 'none', transition: '0.2s' }} />
        </IconButton>
      </Box>

      {/* Footer */}
      {!collapsed && (
        <Box sx={{ p: 2, borderTop: '1px solid', borderColor: 'divider' }}>
          <Typography variant="caption" color="text.secondary">
            © {new Date().getFullYear()} ComplaintDesk
          </Typography>
        </Box>
      )}
    </Box>
  );

  return (
    <Box sx={{ display: 'flex', minHeight: '100vh', bgcolor: 'background.default' }}>
      <AppBar
        position="fixed"
        color="default"
        elevation={0}
        sx={{
          width: { md: `calc(100% - ${drawerWidth}px)` },
          ml: { md: `${drawerWidth}px` },
          bgcolor: 'background.paper',
          borderBottom: '1px solid',
          borderColor: 'divider',
          transition: 'width 0.2s, margin 0.2s',
        }}
      >
        <Toolbar sx={{ justifyContent: 'space-between', gap: 2 }}>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
            <IconButton
              color="inherit"
              edge="start"
              onClick={() => setMobileOpen(true)}
              sx={{ display: { md: 'none' } }}
            >
              <MenuIcon />
            </IconButton>

            <Box
              component="form"
              onSubmit={handleSearch}
              sx={{
                display: { xs: 'none', sm: 'flex' },
                alignItems: 'center',
                bgcolor: 'action.hover',
                borderRadius: 2,
                px: 1.5,
                py: 0.5,
                width: 260,
              }}
            >
              <SearchRoundedIcon fontSize="small" sx={{ color: 'text.secondary', mr: 1 }} />
              <InputBase
                placeholder="Search complaints..."
                value={searchValue}
                onChange={(e) => setSearchValue(e.target.value)}
                sx={{ fontSize: 14, width: '100%' }}
              />
            </Box>
          </Box>

          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
            <Chip label={user.role} color="primary" size="small" sx={{ display: { xs: 'none', sm: 'flex' } }} />

            <Tooltip title={mode === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}>
              <IconButton onClick={toggleMode}>
                {mode === 'dark' ? <LightModeRoundedIcon /> : <DarkModeRoundedIcon />}
              </IconButton>
            </Tooltip>

            <NotificationBell />

            <IconButton onClick={(e) => setAnchorEl(e.currentTarget)}>
              <Avatar sx={{ bgcolor: 'secondary.main', width: 36, height: 36 }}>
                {user.name.charAt(0).toUpperCase()}
              </Avatar>
            </IconButton>
            <Menu anchorEl={anchorEl} open={Boolean(anchorEl)} onClose={() => setAnchorEl(null)}>
              <Box sx={{ px: 2, py: 1 }}>
                <Typography variant="subtitle2" fontWeight={700}>{user.name}</Typography>
                <Typography variant="caption" color="text.secondary">{user.email}</Typography>
              </Box>
              <Divider />
              <MenuItem onClick={() => { setAnchorEl(null); navigate('/profile'); }}>My Profile</MenuItem>
              <MenuItem onClick={() => { setAnchorEl(null); logout(); navigate('/login'); }}>Logout</MenuItem>
            </Menu>
          </Box>
        </Toolbar>
      </AppBar>

      <Box component="nav" sx={{ width: { md: drawerWidth }, flexShrink: { md: 0 }, transition: 'width 0.2s' }}>
        <Drawer
          variant="temporary"
          open={mobileOpen}
          onClose={() => setMobileOpen(false)}
          ModalProps={{ keepMounted: true }}
          sx={{ display: { xs: 'block', md: 'none' }, '& .MuiDrawer-paper': { width: EXPANDED_WIDTH } }}
        >
          {drawerContent}
        </Drawer>
        <Drawer
          variant="permanent"
          sx={{
            display: { xs: 'none', md: 'block' },
            '& .MuiDrawer-paper': {
              width: drawerWidth,
              borderRight: '1px solid',
              borderColor: 'divider',
              overflowX: 'hidden',
              transition: 'width 0.2s',
            },
          }}
          open
        >
          {drawerContent}
        </Drawer>
      </Box>

      <Box component="main" sx={{ flexGrow: 1, width: { md: `calc(100% - ${drawerWidth}px)` }, transition: 'width 0.2s' }}>
        <Toolbar />
        <Box sx={{ p: { xs: 2, md: 4 } }}>
          <AppBreadcrumbs />
          <Outlet />
        </Box>
      </Box>
    </Box>
  );
};

export default DashboardLayout;

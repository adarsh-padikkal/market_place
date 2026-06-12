import { Box, Drawer, List, ListItem, ListItemButton, ListItemIcon, ListItemText, Typography, Badge } from '@mui/material';
import {
  Home as HomeIcon,
  Category as CategoryIcon,
  Message as MessageIcon,
  Storefront as StorefrontIcon,
  Favorite as FavoriteIcon,
  Search as SearchIcon,
  Notifications as NotificationsIcon,
  AccountBalanceWallet as WalletIcon,
  Settings as SettingsIcon,
  HelpOutline as HelpIcon,
} from '@mui/icons-material';
import { useLocation, useNavigate } from 'react-router-dom';

const drawerWidth = 260;

const menuItems = [
  { text: 'Home', icon: <HomeIcon />, path: '/' },
  { text: 'Categories', icon: <CategoryIcon />, path: '/categories' },
  { text: 'Messages', icon: <MessageIcon />, path: '/messages', badge: 5 },
  { text: 'My Ads', icon: <StorefrontIcon />, path: '/my-ads' },
  { text: 'Favourites', icon: <FavoriteIcon />, path: '/favourites', badge: 12 },
  { text: 'Saved Searches', icon: <SearchIcon />, path: '/saved-searches' },
  { text: 'Notifications', icon: <NotificationsIcon />, path: '/notifications' },
  { text: 'Wallet', icon: <WalletIcon />, path: '/wallet' },
  { text: 'Settings', icon: <SettingsIcon />, path: '/settings' },
  { text: 'Help & Support', icon: <HelpIcon />, path: '/support' },
];

const Sidebar = () => {
  const navigate = useNavigate();
  const location = useLocation();

  if (location.pathname === '/login') return null;

  return (
    <Drawer
      variant="permanent"
      sx={{
        width: drawerWidth,
        flexShrink: 0,
        [`& .MuiDrawer-paper`]: { width: drawerWidth, boxSizing: 'border-box', borderRight: 'none', backgroundColor: '#ffffff' },
      }}
    >
      <Box sx={{ p: 3, display: 'flex', alignItems: 'center', cursor: 'pointer' }} onClick={() => navigate('/')}>
        <StorefrontIcon sx={{ color: 'primary.main', mr: 1, fontSize: 32 }} />
        <Typography variant="h5" sx={{ fontWeight: 800, letterSpacing: 0.5, color: 'text.primary' }}>
          Market<span style={{ color: '#00a650' }}>Place</span>
        </Typography>
      </Box>

      <Box sx={{ overflow: 'auto', mt: 2 }}>
        <List sx={{ px: 2 }}>
          {menuItems.map((item) => {
            const isActive = location.pathname === item.path;
            return (
              <ListItem key={item.text} disablePadding sx={{ mb: 0.5 }}>
                <ListItemButton
                  onClick={() => navigate(item.path)}
                  sx={{
                    borderRadius: 2,
                    backgroundColor: isActive ? 'rgba(0, 166, 80, 0.08)' : 'transparent',
                    color: isActive ? 'primary.main' : 'text.secondary',
                    '&:hover': {
                      backgroundColor: isActive ? 'rgba(0, 166, 80, 0.12)' : 'rgba(0,0,0,0.04)',
                    },
                  }}
                >
                  <ListItemIcon sx={{ color: isActive ? 'primary.main' : 'text.secondary', minWidth: 40 }}>
                    {item.icon}
                  </ListItemIcon>
                  <ListItemText 
                    primary={item.text} 
                    primaryTypographyProps={{ 
                      fontWeight: isActive ? 600 : 500,
                      fontSize: '0.95rem'
                    }} 
                  />
                  {item.badge && (
                    <Badge 
                      badgeContent={item.badge} 
                      color="primary" 
                      sx={{ 
                        '& .MuiBadge-badge': { 
                          fontWeight: 700, 
                          backgroundColor: '#00a650',
                          color: 'white'
                        } 
                      }} 
                    />
                  )}
                </ListItemButton>
              </ListItem>
            );
          })}
        </List>
      </Box>
    </Drawer>
  );
};

export default Sidebar;

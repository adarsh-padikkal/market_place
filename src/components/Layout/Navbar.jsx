import { useContext, useState } from 'react';
import { AppBar, Toolbar, Typography, Button, Box, IconButton, InputBase, Avatar, Badge, Select, MenuItem, FormControl } from '@mui/material';
import { AddCircleOutline, Search as SearchIcon, LocationOn, NotificationsNone } from '@mui/icons-material';
import { useNavigate, useLocation } from 'react-router-dom';
import { AppContext } from '../../context/AppContext';

const Navbar = () => {
  const { user, logout } = useContext(AppContext);
  const navigate = useNavigate();
  const location = useLocation();
  const [searchQuery, setSearchQuery] = useState('');
  const [userLocation, setUserLocation] = useState('Bangalore, India');

  if (location.pathname === '/login') return null;

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <AppBar position="sticky" elevation={0} sx={{ borderBottom: '1px solid rgba(0,0,0,0.05)', zIndex: (theme) => theme.zIndex.drawer + 1 }}>
      <Toolbar sx={{ height: 80, display: 'flex', justifyContent: 'space-between', px: { xs: 2, md: 4 } }}>
        
        {/* Search Bar */}
        <Box sx={{ 
          display: 'flex', 
          alignItems: 'center', 
          backgroundColor: '#f4f6f8', 
          borderRadius: 8, 
          px: 2, 
          py: 1, 
          width: '100%', 
          maxWidth: 500,
          border: '1px solid transparent',
          '&:focus-within': { borderColor: 'primary.main', backgroundColor: '#fff' }
        }}>
          <SearchIcon sx={{ color: 'text.secondary', mr: 1 }} />
          <InputBase
            placeholder="Search for cars, phones, laptops and more..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            sx={{ flex: 1, fontWeight: 500, fontSize: '0.95rem' }}
          />
        </Box>

        {/* Right Section */}
        <Box display="flex" alignItems="center" gap={3}>
          
          {/* Location Selector */}
          <Box sx={{ display: { xs: 'none', md: 'flex' }, alignItems: 'center', backgroundColor: '#f4f6f8', borderRadius: 8, px: 1 }}>
            <LocationOn sx={{ color: 'primary.main', ml: 1, fontSize: 20 }} />
            <FormControl variant="standard" sx={{ m: 1, minWidth: 140 }}>
              <Select
                value={userLocation}
                onChange={(e) => setUserLocation(e.target.value)}
                disableUnderline
                sx={{ 
                  fontWeight: 600, 
                  fontSize: '0.9rem',
                  '& .MuiSelect-select': { py: 0.5, px: 1 },
                  '&:focus': { backgroundColor: 'transparent' }
                }}
              >
                <MenuItem value="Bangalore, India">Bangalore, India</MenuItem>
                <MenuItem value="Mumbai, India">Mumbai, India</MenuItem>
                <MenuItem value="Delhi, India">Delhi, India</MenuItem>
              </Select>
            </FormControl>
          </Box>

          {user && (
            <>
              {/* User Profile */}
              <Box sx={{ display: { xs: 'none', sm: 'flex' }, flexDirection: 'column', alignItems: 'flex-end', cursor: 'pointer' }} onClick={handleLogout}>
                <Typography variant="body2" sx={{ fontWeight: 600, color: 'text.primary' }}>
                  Hello, {user.username}
                </Typography>
                <Typography variant="caption" sx={{ color: 'text.secondary' }}>
                  View profile
                </Typography>
              </Box>

              {/* Sell Button */}
              <Button 
                variant="contained" 
                color="primary" 
                startIcon={<AddCircleOutline />}
                onClick={() => navigate('/add-product')}
                sx={{ borderRadius: 8, px: 3, py: 1 }}
              >
                Sell an item
              </Button>

              {/* Notification & Avatar */}
              <IconButton sx={{ backgroundColor: '#f4f6f8' }}>
                <Badge badgeContent={3} color="error">
                  <NotificationsNone sx={{ color: 'text.primary' }} />
                </Badge>
              </IconButton>
              <Avatar sx={{ width: 40, height: 40, bgcolor: 'primary.light' }}>
                {user.username.charAt(0).toUpperCase()}
              </Avatar>
            </>
          )}
        </Box>
      </Toolbar>
    </AppBar>
  );
};

export default Navbar;

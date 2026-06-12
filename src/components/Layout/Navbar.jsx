import { useContext } from 'react';
import { AppBar, Toolbar, Typography, Button, Box, IconButton } from '@mui/material';
import { AddCircleOutline, Logout, Storefront } from '@mui/icons-material';
import { useNavigate, useLocation } from 'react-router-dom';
import { AppContext } from '../../context/AppContext';

const Navbar = () => {
  const { user, logout } = useContext(AppContext);
  const navigate = useNavigate();
  const location = useLocation();

  if (location.pathname === '/login') return null;

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <AppBar position="sticky">
      <Toolbar>
        <Box display="flex" alignItems="center" sx={{ flexGrow: 1, cursor: 'pointer' }} onClick={() => navigate('/')}>
          <Storefront sx={{ color: 'primary.main', mr: 1, fontSize: 32 }} />
          <Typography variant="h5" sx={{ fontWeight: 700, letterSpacing: 1 }}>
            Market<span style={{ color: '#00d084' }}>Place</span>
          </Typography>
        </Box>
        
        {user && (
          <Box display="flex" alignItems="center" gap={2}>
            <Typography variant="body1" sx={{ display: { xs: 'none', sm: 'block' } }}>
              Hello, <strong>{user.username}</strong>
            </Typography>
            <Button 
              variant="contained" 
              color="primary" 
              startIcon={<AddCircleOutline />}
              onClick={() => navigate('/add-product')}
            >
              Sell
            </Button>
            <IconButton color="error" onClick={handleLogout} title="Logout">
              <Logout />
            </IconButton>
          </Box>
        )}
      </Toolbar>
    </AppBar>
  );
};

export default Navbar;

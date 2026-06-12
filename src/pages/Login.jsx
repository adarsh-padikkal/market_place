import { useState, useContext } from 'react';
import { Box, Typography, TextField, Button, InputAdornment, IconButton, Checkbox, FormControlLabel, Grid, Divider } from '@mui/material';
import { Visibility, VisibilityOff, MailOutline, LockOutlined, Storefront, VerifiedUser, LocalOffer, LocationOn, Google, Facebook, Apple } from '@mui/icons-material';
import { useNavigate } from 'react-router-dom';
import { AppContext } from '../context/AppContext';

import loginHeroImg from '../assets/login_hero.png';

const Login = () => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const { login } = useContext(AppContext);
  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault();
    if (username.trim() && password.trim()) {
      login(username);
      navigate('/');
    }
  };

  return (
    <Box sx={{ minHeight: '100vh', display: 'flex', backgroundColor: '#ffffff' }}>
      
      {/* Left Side - Branding & Hero */}
      <Box sx={{ 
        flex: 1, 
        display: { xs: 'none', md: 'flex' }, 
        flexDirection: 'column', 
        backgroundColor: '#ffffff', 
        p: 6,
        position: 'relative',
        overflow: 'hidden'
      }}>
        {/* Decorative Dots Pattern */}
        <Box sx={{ 
          position: 'absolute', 
          right: 40, 
          top: 40, 
          width: 80, 
          height: 80, 
          backgroundImage: 'radial-gradient(#00a650 1.5px, transparent 1.5px)', 
          backgroundSize: '16px 16px',
          opacity: 0.2,
          zIndex: 0 
        }} />

        {/* Logo */}
        <Box display="flex" alignItems="center" mb={8} sx={{ zIndex: 1 }}>
          <Storefront sx={{ color: 'primary.main', mr: 1, fontSize: 32 }} />
          <Typography variant="h5" sx={{ fontWeight: 800, letterSpacing: 0.5, color: 'text.primary' }}>
            Market<span style={{ color: '#00a650' }}>Place</span>
          </Typography>
        </Box>

        {/* Hero Text */}
        <Box sx={{ maxWidth: 480, zIndex: 1 }}>
          <Typography variant="h3" sx={{ fontWeight: 800, mb: 1, color: '#1a1d20' }}>
            Buy. Sell. Discover.
          </Typography>
          <Typography variant="h3" sx={{ fontWeight: 800, mb: 3, color: '#1a1d20' }}>
            Local is Better.
          </Typography>
          <Typography variant="body1" sx={{ color: 'text.secondary', mb: 6, fontWeight: 500, fontSize: '1.1rem', lineHeight: 1.6 }}>
            Join thousands of people using MarketPlace to buy, sell and discover great deals in your community.
          </Typography>

          {/* Features List */}
          <Box sx={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
            <Box sx={{ display: 'flex', gap: 2 }}>
              <Box sx={{ backgroundColor: 'rgba(0, 166, 80, 0.08)', p: 1.5, borderRadius: '16px', height: 'fit-content' }}>
                <VerifiedUser color="primary" />
              </Box>
              <Box>
                <Typography variant="subtitle1" sx={{ fontWeight: 700 }}>Safe & Secure</Typography>
                <Typography variant="body2" color="text.secondary">Your safety is our priority.</Typography>
              </Box>
            </Box>

            <Box sx={{ display: 'flex', gap: 2 }}>
              <Box sx={{ backgroundColor: 'rgba(0, 166, 80, 0.08)', p: 1.5, borderRadius: '16px', height: 'fit-content' }}>
                <LocalOffer color="primary" />
              </Box>
              <Box>
                <Typography variant="subtitle1" sx={{ fontWeight: 700 }}>Great Deals</Typography>
                <Typography variant="body2" color="text.secondary">Find amazing products at the best prices.</Typography>
              </Box>
            </Box>

            <Box sx={{ display: 'flex', gap: 2 }}>
              <Box sx={{ backgroundColor: 'rgba(0, 166, 80, 0.08)', p: 1.5, borderRadius: '16px', height: 'fit-content' }}>
                <LocationOn color="primary" />
              </Box>
              <Box>
                <Typography variant="subtitle1" sx={{ fontWeight: 700 }}>Local & Trusted</Typography>
                <Typography variant="body2" color="text.secondary">Buy and sell with people in your community.</Typography>
              </Box>
            </Box>
          </Box>
        </Box>

        {/* Hero Image & Pale Green Backdrop Circle */}
        <Box sx={{
          position: 'absolute',
          bottom: -100,
          right: -50,
          width: 500,
          height: 500,
          borderRadius: '50%',
          backgroundColor: 'rgba(0, 166, 80, 0.05)',
          zIndex: 0
        }} />
        <Box 
          component="img" 
          src={loginHeroImg} 
          alt="MarketPlace App"
          sx={{ 
            position: 'absolute', 
            bottom: 0, 
            right: 0, 
            width: '80%', 
            maxWidth: 550,
            objectFit: 'contain',
            mixBlendMode: 'darken'
          }}
        />
      </Box>

      {/* Right Side - Form */}
      <Box sx={{ 
        flex: 1, 
        display: 'flex', 
        flexDirection: 'column', 
        p: { xs: 4, md: 6 },
        justifyContent: 'center',
        position: 'relative'
      }}>
        
        {/* Top Right Sign Up Link */}
        <Box sx={{ position: 'absolute', top: 32, right: 48, display: { xs: 'none', sm: 'block' } }}>
          <Typography variant="body2" sx={{ fontWeight: 600 }}>
            Don't have an account? <Typography component="span" color="primary" sx={{ cursor: 'pointer', fontWeight: 700 }}>Sign up</Typography>
          </Typography>
        </Box>

        <Box sx={{ maxWidth: 440, width: '100%', mx: 'auto' }}>
          {/* Mobile Only Logo */}
          <Box display={{ xs: 'flex', md: 'none' }} alignItems="center" mb={4}>
            <Storefront sx={{ color: 'primary.main', mr: 1, fontSize: 32 }} />
            <Typography variant="h5" sx={{ fontWeight: 800, letterSpacing: 0.5, color: 'text.primary' }}>
              Market<span style={{ color: '#00a650' }}>Place</span>
            </Typography>
          </Box>

          <Typography variant="h4" sx={{ fontWeight: 800, mb: 1, color: '#1a1d20' }}>
            Welcome Back!
          </Typography>
          <Typography variant="body1" sx={{ color: 'text.secondary', mb: 4, fontWeight: 500 }}>
            Login to continue to your account
          </Typography>

          <form onSubmit={handleLogin}>
            <Typography variant="body2" sx={{ fontWeight: 600, mb: 1 }}>Email or Phone Number</Typography>
            <TextField
              fullWidth
              placeholder="Enter your email or phone number"
              variant="outlined"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              required
              sx={{ mb: 3 }}
              InputProps={{
                startAdornment: (
                  <InputAdornment position="start">
                    <MailOutline sx={{ color: 'text.secondary' }} />
                  </InputAdornment>
                ),
              }}
            />

            <Typography variant="body2" sx={{ fontWeight: 600, mb: 1 }}>Password</Typography>
            <TextField
              fullWidth
              placeholder="Enter your password"
              type={showPassword ? 'text' : 'password'}
              variant="outlined"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              sx={{ mb: 1 }}
              InputProps={{
                startAdornment: (
                  <InputAdornment position="start">
                    <LockOutlined sx={{ color: 'text.secondary' }} />
                  </InputAdornment>
                ),
                endAdornment: (
                  <InputAdornment position="end">
                    <IconButton onClick={() => setShowPassword(!showPassword)} edge="end" size="small">
                      {showPassword ? <VisibilityOff fontSize="small" /> : <Visibility fontSize="small" />}
                    </IconButton>
                  </InputAdornment>
                ),
              }}
            />
            
            <Box sx={{ display: 'flex', justifyContent: 'flex-end', mb: 2 }}>
              <Typography variant="body2" color="primary" sx={{ fontWeight: 600, cursor: 'pointer' }}>
                Forgot password?
              </Typography>
            </Box>
            
            <Box sx={{ mb: 3 }}>
              <FormControlLabel 
                control={<Checkbox color="primary" size="small" />} 
                label={<Typography variant="body2" sx={{ fontWeight: 500, color: 'text.secondary' }}>Remember me</Typography>} 
              />
            </Box>

            <Button
              type="submit"
              fullWidth
              variant="contained"
              color="primary"
              size="large"
              sx={{ py: 1.5, mb: 4, borderRadius: 1, fontSize: '1rem' }}
            >
              Log in
            </Button>
          </form>

          <Divider sx={{ mb: 4, color: 'text.secondary', fontSize: '0.85rem', fontWeight: 500 }}>
            or continue with
          </Divider>

          <Grid container spacing={2} sx={{ mb: 4 }}>
            <Grid item xs={4}>
              <Button fullWidth variant="outlined" startIcon={<Google sx={{ color: '#DB4437' }} />} sx={{ borderRadius: 1, borderColor: 'rgba(0,0,0,0.1)', color: 'text.primary', fontWeight: 600 }}>
                Google
              </Button>
            </Grid>
            <Grid item xs={4}>
              <Button fullWidth variant="outlined" startIcon={<Facebook sx={{ color: '#4267B2' }} />} sx={{ borderRadius: 1, borderColor: 'rgba(0,0,0,0.1)', color: 'text.primary', fontWeight: 600 }}>
                Facebook
              </Button>
            </Grid>
            <Grid item xs={4}>
              <Button fullWidth variant="outlined" startIcon={<Apple sx={{ color: '#000000' }} />} sx={{ borderRadius: 1, borderColor: 'rgba(0,0,0,0.1)', color: 'text.primary', fontWeight: 600 }}>
                Apple
              </Button>
            </Grid>
          </Grid>

          <Typography variant="caption" display="block" align="center" sx={{ color: 'text.secondary', fontWeight: 500 }}>
            By continuing, you agree to our <Typography component="span" variant="caption" color="primary" sx={{ fontWeight: 600, cursor: 'pointer' }}>Terms of Service</Typography> and <Typography component="span" variant="caption" color="primary" sx={{ fontWeight: 600, cursor: 'pointer' }}>Privacy Policy</Typography>
          </Typography>

        </Box>
      </Box>
    </Box>
  );
};

export default Login;

import { Box, Typography, Button, Paper, IconButton } from '@mui/material';
import { LocationOn, Close as CloseIcon, History as HistoryIcon, PhoneAndroid, Apple } from '@mui/icons-material';
import mobilePromoImg from '../../assets/mobile_app_promo.png';

const RightWidgets = () => {
  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', gap: 3 }}>
      
      {/* Location Card */}
      <Paper elevation={0} sx={{ p: 3, border: '1px solid rgba(0,0,0,0.04)' }}>
        <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 2 }}>
          <Typography variant="subtitle1" sx={{ fontWeight: 700 }}>Your Location</Typography>
          <Typography variant="body2" sx={{ color: 'primary.main', fontWeight: 600, cursor: 'pointer' }}>Change</Typography>
        </Box>
        <Box sx={{ display: 'flex', gap: 1.5 }}>
          <LocationOn sx={{ color: 'text.secondary' }} />
          <Box>
            <Typography variant="body2" sx={{ fontWeight: 600, color: 'text.primary' }}>Bangalore, India</Typography>
            <Typography variant="caption" sx={{ color: 'text.secondary' }}>560001</Typography>
          </Box>
        </Box>
      </Paper>

      {/* Sell Prompt Card */}
      <Paper elevation={0} sx={{ p: 3, backgroundColor: '#f0fdf4', border: '1px solid rgba(0, 166, 80, 0.1)' }}>
        <Typography variant="subtitle1" sx={{ fontWeight: 700, mb: 1, color: '#1a1d20' }}>
          Want to sell something?
        </Typography>
        <Typography variant="body2" sx={{ color: 'text.secondary', mb: 3 }}>
          It's quick and easy.
        </Typography>
        <Button variant="contained" color="primary" fullWidth sx={{ py: 1 }}>
          + Sell an item
        </Button>
      </Paper>

      {/* Mobile App Promo */}
      <Paper elevation={0} sx={{ border: '1px solid rgba(0,0,0,0.04)', overflow: 'hidden' }}>
        <Box sx={{ p: 3, pb: 0 }}>
          <Typography variant="subtitle1" sx={{ fontWeight: 700, mb: 1 }}>
            Browse items on the go
          </Typography>
          <Typography variant="body2" sx={{ color: 'text.secondary', mb: 2 }}>
            Get the app for a better experience.
          </Typography>
          <Box sx={{ display: 'flex', gap: 1, flexDirection: 'column', mb: 2 }}>
            <Button variant="contained" sx={{ justifyContent: 'flex-start', backgroundColor: '#000', color: '#fff', borderRadius: 2, '&:hover': { backgroundColor: '#333' } }} startIcon={<Apple />}>
              App Store
            </Button>
            <Button variant="contained" sx={{ justifyContent: 'flex-start', backgroundColor: '#000', color: '#fff', borderRadius: 2, '&:hover': { backgroundColor: '#333' } }} startIcon={<PhoneAndroid />}>
              Google Play
            </Button>
          </Box>
        </Box>
        <Box 
          component="img" 
          src={mobilePromoImg} 
          alt="Mobile App Promo" 
          sx={{ width: '100%', height: 200, objectFit: 'contain', backgroundColor: '#f4f6f8', mixBlendMode: 'darken' }} 
        />
      </Paper>

      {/* Recent Searches */}
      <Box sx={{ pt: 2 }}>
        <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 2 }}>
          <Typography variant="subtitle1" sx={{ fontWeight: 700 }}>Recent Searches</Typography>
          <Typography variant="body2" sx={{ color: 'primary.main', fontWeight: 600, cursor: 'pointer' }}>View all</Typography>
        </Box>
        
        {['iPhone 13', 'Royal Enfield Classic 350', '2 BHK Apartment', 'Gaming Laptop', 'Sofa Set'].map((search, idx) => (
          <Box key={idx} sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', py: 1.5, borderBottom: '1px solid rgba(0,0,0,0.04)' }}>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
              <HistoryIcon sx={{ color: 'text.secondary', fontSize: 20 }} />
              <Typography variant="body2" sx={{ color: 'text.secondary', fontWeight: 500 }}>{search}</Typography>
            </Box>
            <IconButton size="small">
              <CloseIcon sx={{ fontSize: 16 }} />
            </IconButton>
          </Box>
        ))}
      </Box>

    </Box>
  );
};

export default RightWidgets;

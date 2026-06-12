import { Box, Typography, Button } from '@mui/material';
import homeHeroImg from '../../assets/home_hero.png';

const HeroBanner = () => {
  return (
    <Box 
      sx={{ 
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        backgroundColor: '#f4f9f6',
        p: { xs: 3, md: 6 },
        mb: 4,
        position: 'relative',
        overflow: 'hidden'
      }}
    >
      <Box sx={{ maxWidth: '50%', zIndex: 1 }}>
        <Typography variant="h3" sx={{ fontWeight: 800, mb: 1, color: '#1a1d20' }}>
          Buy. Sell. Discover.
        </Typography>
        <Typography variant="h3" sx={{ fontWeight: 800, mb: 2, color: '#1a1d20' }}>
          Local is better.
        </Typography>
        <Typography variant="body1" sx={{ color: 'text.secondary', mb: 3, fontWeight: 500 }}>
          Find great deals near you<br/>
          or sell what you don't need.
        </Typography>
        <Button variant="contained" color="primary" sx={{ px: 4, py: 1.5, borderRadius: 8 }}>
          Explore Now
        </Button>
      </Box>

      {/* Hero Image */}
      <Box 
        component="img"
        src={homeHeroImg}
        alt="MarketPlace Hero"
        sx={{ 
          position: 'absolute',
          right: -20,
          top: 0,
          height: '100%',
          width: '55%',
          objectFit: 'contain',
          mixBlendMode: 'darken'
        }}
      />
    </Box>
  );
};

export default HeroBanner;

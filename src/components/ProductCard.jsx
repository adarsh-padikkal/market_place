import { Card, CardMedia, CardContent, Typography, Box, IconButton, Chip } from '@mui/material';
import { FavoriteBorder } from '@mui/icons-material';

const ProductCard = ({ product }) => {
  const { title, price, image, location, dateAdded } = product;

  // Placeholder relative time function
  const timeAgo = "2 hours ago"; // In a real app, calculate this based on dateAdded

  return (
    <Card sx={{ 
      height: '100%', 
      display: 'flex', 
      flexDirection: 'column',
      overflow: 'hidden'
    }}>
      <Box sx={{ position: 'relative', height: 180, backgroundColor: '#f4f6f8' }}>
        <CardMedia
          component="img"
          height="100%"
          image={image || 'https://via.placeholder.com/400x300?text=Product'}
          alt={title}
          sx={{ objectFit: 'contain', mixBlendMode: 'multiply', p: 1 }}
        />
        
        {/* Favorite Icon */}
        <IconButton 
          sx={{ 
            position: 'absolute', 
            top: 8, 
            right: 8, 
            backgroundColor: 'rgba(255,255,255,0.7)',
            '&:hover': { backgroundColor: 'white' },
            width: 32,
            height: 32
          }}
        >
          <FavoriteBorder sx={{ fontSize: 20, color: 'text.secondary' }} />
        </IconButton>

        {/* Featured Tag */}
        <Chip 
          label="FEATURED" 
          size="small" 
          sx={{ 
            position: 'absolute', 
            bottom: 8, 
            left: 8,
            fontWeight: 700,
            fontSize: '0.65rem',
            backgroundColor: '#00a650',
            color: 'white',
            borderRadius: 1,
            height: 20
          }} 
        />
      </Box>
      <CardContent sx={{ flexGrow: 1, display: 'flex', flexDirection: 'column', p: 2, '&:last-child': { pb: 2 } }}>
        <Typography variant="subtitle1" sx={{ fontWeight: 600, color: 'text.primary', mb: 0.5, lineHeight: 1.2, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
          {title}
        </Typography>
        <Typography variant="h6" sx={{ fontWeight: 700, color: '#00a650', mb: 2 }}>
          ₹{price.toLocaleString('en-IN')}
        </Typography>
        
        <Box sx={{ mt: 'auto' }}>
          <Typography variant="caption" sx={{ color: 'text.secondary', display: 'block', mb: 0.5 }}>
            {location}
          </Typography>
          <Typography variant="caption" sx={{ color: 'text.secondary', display: 'block' }}>
            {timeAgo}
          </Typography>
        </Box>
      </CardContent>
    </Card>
  );
};

export default ProductCard;

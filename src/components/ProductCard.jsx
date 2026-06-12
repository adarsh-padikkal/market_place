import { Card, CardMedia, CardContent, Typography, Box, Chip } from '@mui/material';
import { LocationOn, AccessTime } from '@mui/icons-material';

const ProductCard = ({ product }) => {
  const { title, price, category, image, location, dateAdded } = product;

  const formattedDate = new Date(dateAdded).toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric'
  });

  return (
    <Card sx={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
      <Box sx={{ position: 'relative' }}>
        <CardMedia
          component="img"
          height="200"
          image={image || 'https://via.placeholder.com/400x300?text=No+Image'}
          alt={title}
          sx={{ objectFit: 'cover' }}
        />
        <Chip 
          label={category} 
          color="secondary" 
          size="small" 
          sx={{ 
            position: 'absolute', 
            top: 10, 
            right: 10,
            fontWeight: 'bold',
            backdropFilter: 'blur(4px)',
            backgroundColor: 'rgba(123, 31, 162, 0.9)'
          }} 
        />
      </Box>
      <CardContent sx={{ flexGrow: 1, display: 'flex', flexDirection: 'column' }}>
        <Typography gutterBottom variant="h5" component="h2" sx={{ fontWeight: 600, mb: 1, color: 'primary.main' }}>
          ${price.toLocaleString()}
        </Typography>
        <Typography variant="body1" sx={{ fontWeight: 500, mb: 2, flexGrow: 1, overflow: 'hidden', textOverflow: 'ellipsis', display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical' }}>
          {title}
        </Typography>
        
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mt: 'auto', pt: 2, borderTop: '1px solid rgba(255,255,255,0.1)' }}>
          <Box display="flex" alignItems="center">
            <LocationOn sx={{ fontSize: 16, color: 'text.secondary', mr: 0.5 }} />
            <Typography variant="caption" color="text.secondary">
              {location}
            </Typography>
          </Box>
          <Box display="flex" alignItems="center">
            <AccessTime sx={{ fontSize: 16, color: 'text.secondary', mr: 0.5 }} />
            <Typography variant="caption" color="text.secondary">
              {formattedDate}
            </Typography>
          </Box>
        </Box>
      </CardContent>
    </Card>
  );
};

export default ProductCard;

import { useContext, useState } from 'react';
import { Box, Container, Typography, Grid } from '@mui/material';
import { AppContext } from '../context/AppContext';
import ProductCard from '../components/ProductCard';
import HeroBanner from '../components/Home/HeroBanner';
import CategoryBrowser from '../components/Home/CategoryBrowser';
import RightWidgets from '../components/Home/RightWidgets';

const Home = () => {
  const { products } = useContext(AppContext);
  // Temporary: Just grab first few for "Recommended"
  const recommendedProducts = products.slice(0, 4);
  const featuredProducts = products.slice(4, 8); // Assuming we have enough, or just slice products

  return (
    <Box sx={{ minHeight: '100vh', pt: 4, pb: 8, px: { xs: 2, md: 4 } }}>
      <Grid container spacing={4}>
        
        {/* Main Left Content */}
        <Grid item xs={12} lg={9}>
          <HeroBanner />
          <CategoryBrowser />
          
          <Box sx={{ mb: 4 }}>
            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
              <Typography variant="h6" sx={{ fontWeight: 700 }}>
                Recommended for you
              </Typography>
              <Typography variant="body2" sx={{ color: 'primary.main', fontWeight: 600, cursor: 'pointer' }}>
                View all
              </Typography>
            </Box>
            
            {recommendedProducts.length > 0 ? (
              <Grid container spacing={2}>
                {recommendedProducts.map((product) => (
                  <Grid item key={product.id} xs={12} sm={6} md={3}>
                    <ProductCard product={product} />
                  </Grid>
                ))}
              </Grid>
            ) : (
              <Typography color="text.secondary">No recommendations available.</Typography>
            )}
          </Box>

          <Box>
            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
              <Typography variant="h6" sx={{ fontWeight: 700 }}>
                Featured Listings
              </Typography>
              <Typography variant="body2" sx={{ color: 'primary.main', fontWeight: 600, cursor: 'pointer' }}>
                View all
              </Typography>
            </Box>
            
            {featuredProducts.length > 0 ? (
              <Grid container spacing={2}>
                {featuredProducts.map((product) => (
                  <Grid item key={product.id} xs={12} sm={6} md={3}>
                    <ProductCard product={product} />
                  </Grid>
                ))}
              </Grid>
            ) : (
              <Typography color="text.secondary">No featured listings available.</Typography>
            )}
          </Box>
          
        </Grid>

        {/* Right Sidebar Widgets */}
        <Grid item xs={12} lg={3}>
          <RightWidgets />
        </Grid>

      </Grid>
    </Box>
  );
};

export default Home;

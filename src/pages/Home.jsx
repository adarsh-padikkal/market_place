import { useContext, useState } from 'react';
import { Box, Container, Typography, Grid, Chip, TextField, InputAdornment } from '@mui/material';
import { Search as SearchIcon } from '@mui/icons-material';
import { AppContext } from '../context/AppContext';
import ProductCard from '../components/ProductCard';

const Home = () => {
  const { products, categories } = useContext(AppContext);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');

  const filteredProducts = products.filter((product) => {
    const matchesSearch = product.title.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          product.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === 'All' || product.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <Box sx={{ minHeight: '100vh', backgroundColor: 'background.default', pt: 4, pb: 8 }}>
      <Container maxWidth="lg">
        {/* Hero / Search Section */}
        <Box sx={{ mb: 6, textAlign: 'center' }}>
          <Typography variant="h3" sx={{ fontWeight: 700, mb: 2 }}>
            Find anything you need.
          </Typography>
          <Typography variant="h6" color="text.secondary" sx={{ mb: 4, fontWeight: 400 }}>
            Buy and sell locally with ease.
          </Typography>
          
          <Box sx={{ maxWidth: 600, mx: 'auto' }}>
            <TextField
              fullWidth
              placeholder="Search for cars, mobile phones and more..."
              variant="outlined"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              InputProps={{
                startAdornment: (
                  <InputAdornment position="start">
                    <SearchIcon color="primary" />
                  </InputAdornment>
                ),
                sx: { 
                  borderRadius: 8, 
                  backgroundColor: 'background.paper',
                  '&:hover': {
                    backgroundColor: 'rgba(255,255,255,0.05)'
                  }
                }
              }}
            />
          </Box>
        </Box>

        {/* Categories Section */}
        <Box sx={{ mb: 6, display: 'flex', gap: 1.5, flexWrap: 'wrap', justifyContent: 'center' }}>
          <Chip 
            label="All Categories" 
            onClick={() => setSelectedCategory('All')}
            color={selectedCategory === 'All' ? 'primary' : 'default'}
            variant={selectedCategory === 'All' ? 'filled' : 'outlined'}
            sx={{ px: 2, py: 2.5, borderRadius: 2, fontWeight: 500, fontSize: '1rem', cursor: 'pointer' }}
          />
          {categories.map((category) => (
            <Chip 
              key={category}
              label={category} 
              onClick={() => setSelectedCategory(category)}
              color={selectedCategory === category ? 'primary' : 'default'}
              variant={selectedCategory === category ? 'filled' : 'outlined'}
              sx={{ px: 2, py: 2.5, borderRadius: 2, fontWeight: 500, fontSize: '1rem', cursor: 'pointer' }}
            />
          ))}
        </Box>

        {/* Products Grid */}
        <Typography variant="h5" sx={{ mb: 3, fontWeight: 600 }}>
          {selectedCategory === 'All' ? 'Fresh Recommendations' : `${selectedCategory} listings`}
        </Typography>
        
        {filteredProducts.length > 0 ? (
          <Grid container spacing={3}>
            {filteredProducts.map((product) => (
              <Grid item key={product.id} xs={12} sm={6} md={4} lg={3}>
                <ProductCard product={product} />
              </Grid>
            ))}
          </Grid>
        ) : (
          <Box sx={{ textAlign: 'center', py: 8, backgroundColor: 'background.paper', borderRadius: 4 }}>
            <Typography variant="h6" color="text.secondary">
              No products found matching your criteria.
            </Typography>
          </Box>
        )}
      </Container>
    </Box>
  );
};

export default Home;

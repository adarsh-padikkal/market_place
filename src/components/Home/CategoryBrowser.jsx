import { Box, Typography, IconButton } from '@mui/material';
import {
  Laptop as ElectronicsIcon,
  PhoneIphone as MobilesIcon,
  DirectionsCar as VehiclesIcon,
  HomeWork as PropertyIcon,
  Chair as HomeLifestyleIcon,
  WorkOutline as JobsIcon,
  DesignServices as ServicesIcon,
  MenuBook as BooksIcon,
  MoreHoriz as MoreIcon
} from '@mui/icons-material';

const categoriesData = [
  { label: 'Electronics', icon: <ElectronicsIcon />, color: 'primary.light', bg: 'rgba(51, 183, 115, 0.1)' },
  { label: 'Mobiles', icon: <MobilesIcon />, color: 'secondary.main', bg: 'rgba(123, 31, 162, 0.1)' },
  { label: 'Vehicles', icon: <VehiclesIcon />, color: 'error.main', bg: 'rgba(211, 47, 47, 0.1)' },
  { label: 'Property', icon: <PropertyIcon />, color: 'success.main', bg: 'rgba(46, 125, 50, 0.1)' },
  { label: 'Home & Lifestyle', icon: <HomeLifestyleIcon />, color: 'warning.main', bg: 'rgba(237, 108, 2, 0.1)' },
  { label: 'Jobs', icon: <JobsIcon />, color: 'info.main', bg: 'rgba(2, 136, 209, 0.1)' },
  { label: 'Services', icon: <ServicesIcon />, color: 'primary.main', bg: 'rgba(0, 166, 80, 0.1)' },
  { label: 'Books & Hobbies', icon: <BooksIcon />, color: 'secondary.light', bg: 'rgba(174, 82, 212, 0.1)' },
  { label: 'More', icon: <MoreIcon />, color: 'text.secondary', bg: 'rgba(0,0,0,0.05)' }
];

const CategoryBrowser = () => {
  return (
    <Box sx={{ mb: 6 }}>
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
        <Typography variant="h6" sx={{ fontWeight: 700 }}>
          Browse by Category
        </Typography>
        <Typography variant="body2" sx={{ color: 'primary.main', fontWeight: 600, cursor: 'pointer' }}>
          View all
        </Typography>
      </Box>
      
      <Box sx={{ display: 'flex', justifyContent: 'space-between', gap: 2, overflowX: 'auto', pb: 2 }}>
        {categoriesData.map((cat, index) => (
          <Box key={index} sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center', minWidth: 80, cursor: 'pointer' }}>
            <IconButton 
              sx={{ 
                backgroundColor: cat.bg, 
                color: cat.color,
                width: 64, 
                height: 64, 
                mb: 1.5,
                transition: 'transform 0.2s',
                '&:hover': {
                  backgroundColor: cat.bg,
                  transform: 'scale(1.05)'
                }
              }}
            >
              {cat.icon}
            </IconButton>
            <Typography variant="caption" sx={{ fontWeight: 600, color: 'text.primary', textAlign: 'center', lineHeight: 1.2 }}>
              {cat.label}
            </Typography>
          </Box>
        ))}
      </Box>
    </Box>
  );
};

export default CategoryBrowser;

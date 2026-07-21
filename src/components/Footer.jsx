import React from 'react';
import { Box, Container, Typography, Grid } from '@mui/material';
import { FlightTakeoff as FlightIcon, Public as PublicIcon, Favorite as FavIcon, Security as SecurityIcon } from '@mui/icons-material';

function Footer() {
  return (
    <Box 
      component="footer" 
      sx={{ 
        bgcolor: 'background.paper', 
        borderTop: '1px solid',
        borderColor: 'divider',
        pt: 8,
        pb: 6,
        mt: 'auto',
        position: 'relative',
        overflow: 'hidden',
        '&::before': {
          content: '""',
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          height: '3px',
          background: 'linear-gradient(90deg, #1976d2, #4fc3f7, #ff4081, #1976d2)'
        }
      }}
    >
      <Container maxWidth="lg">
        <Grid container spacing={4} sx={{ mb: 6, justifyContent: 'space-between' }}>
          <Grid item xs={12} md={5}>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5, mb: 2 }}>
              <Box sx={{ p: 1, bgcolor: 'primary.main', color: 'white', borderRadius: 2.5, display: 'flex' }}>
                <FlightIcon />
              </Box>
              <Typography variant="h6" sx={{ fontWeight: 900, letterSpacing: '-0.5px' }}>
                TravelPlanner <Box component="span" sx={{ color: 'primary.main' }}>Elite</Box>
              </Typography>
            </Box>
            <Typography variant="body2" color="text.secondary" sx={{ fontWeight: 500, lineHeight: 1.7, maxWidth: '380px' }}>
              Dünyanın hər yerindən ən gözəl istiqamətləri kəşf edin, unudulmaz səyahət planları yaradın və xatirələrinizi bir arada toplayın.
            </Typography>
          </Grid>

          <Grid item xs={12} sm={6} md={3}>
            <Typography variant="subtitle2" sx={{ fontWeight: 800, mb: 2.5, textTransform: 'uppercase', letterSpacing: 1, color: 'text.primary' }}>
              Xüsusiyyətlər
            </Typography>
            <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1.5 }}>
              <Typography variant="body2" color="text.secondary" sx={{ fontWeight: 600, display: 'flex', alignItems: 'center', gap: 1 }}>
                <PublicIcon fontSize="small" color="primary" /> Ölkələr & Şəhərlər
              </Typography>
              <Typography variant="body2" color="text.secondary" sx={{ fontWeight: 600, display: 'flex', alignItems: 'center', gap: 1 }}>
                <FavIcon fontSize="small" color="secondary" /> Maraqlı Məkanlar
              </Typography>
              <Typography variant="body2" color="text.secondary" sx={{ fontWeight: 600, display: 'flex', alignItems: 'center', gap: 1 }}>
                <SecurityIcon fontSize="small" color="success" /> Təhlükəsiz Planlaşdırma
              </Typography>
            </Box>
          </Grid>

          <Grid item xs={12} sm={6} md={3}>
            <Typography variant="subtitle2" sx={{ fontWeight: 800, mb: 2.5, textTransform: 'uppercase', letterSpacing: 1, color: 'text.primary' }}>
              Dəstək & Status
            </Typography>
            <Typography variant="body2" color="text.secondary" sx={{ fontWeight: 500, lineHeight: 1.7 }}>
              Hər hansı sual və ya təklifiniz üçün sistem daxilindəki dəstək xəttindən istifadə edə bilərsiniz. Səyahətiniz uğurlu olsun! ✈️
            </Typography>
          </Grid>
        </Grid>

        <Box sx={{ borderTop: '1px solid', borderColor: 'divider', pt: 4, display: 'flex', flexDirection: { xs: 'column', sm: 'row' }, justifyContent: 'space-between', alignItems: 'center', gap: 2, textAlign: { xs: 'center', sm: 'left' } }}>
          <Typography variant="body2" color="text.secondary" sx={{ fontWeight: 500 }}>
            © {new Date().getFullYear()} TravelPlanner Elite. Bütün hüquqlar qorunur.
          </Typography>
          <Typography variant="body2" color="text.secondary" sx={{ fontWeight: 600, display: 'flex', alignItems: 'center', gap: 0.5 }}>
            Sevgi və ehtirasla hazırlanmışdır 🌍
          </Typography>
        </Box>
      </Container>
    </Box>
  );
}

export default Footer;
import React from 'react';
import { Grid, Card, CardMedia, CardContent, Typography, Box, Button, Chip } from '@mui/material';
import { Star as StarIcon, AddLocationAlt as AddLocIcon } from '@mui/icons-material';

function PlaceCard({ place, getActivityIcon, onAddToPlan }) {
  return (
    <Grid item xs={12} sm={6} md={4} sx={{ display: 'flex', minWidth: 0 }}>
      <Card 
        sx={{ 
          width: '100%',
          minWidth: 0,
          display: 'flex', 
          flexDirection: 'column', 
          flexGrow: 1,
          borderRadius: 4, 
          overflow: 'hidden', 
          boxShadow: '0 10px 30px rgba(0,0,0,0.06)',
          border: '1px solid',
          borderColor: 'divider',
          transition: 'all 0.4s cubic-bezier(0.4, 0, 0.2, 1)',
          '&:hover': {
            transform: 'translateY(-8px)',
            boxShadow: '0 20px 40px rgba(0,0,0,0.12)',
            '& .card-media': {
              transform: 'scale(1.06)'
            }
          }
        }}
      >
        <Box sx={{ overflow: 'hidden', position: 'relative', height: 200, flexShrink: 0 }}>
          <CardMedia
            component="img"
            image={place.imageUrl}
            alt={place.name}
            className="card-media"
            sx={{ 
              height: '100%', 
              objectFit: 'cover',
              transition: 'transform 0.6s cubic-bezier(0.4, 0, 0.2, 1)' 
            }}
          />
          <Box 
            sx={{ 
              position: 'absolute', 
              top: 15, 
              right: 15, 
              bgcolor: 'rgba(0, 0, 0, 0.75)', 
              backdropFilter: 'blur(8px)',
              color: 'white',
              px: 1.5,
              py: 0.6,
              borderRadius: 3,
              display: 'flex',
              alignItems: 'center',
              gap: 0.5,
              fontWeight: 700,
              fontSize: '0.85rem'
            }}
          >
            <StarIcon sx={{ color: '#ffb400', fontSize: '1rem' }} />
            {place.rating}
          </Box>
        </Box>

        <CardContent sx={{ display: 'flex', flexDirection: 'column', flexGrow: 1, p: 3, justifyContent: 'space-between', minWidth: 0 }}>
          <Box sx={{ minWidth: 0 }}>
            <Typography 
              variant="h6" 
              sx={{ 
                fontWeight: 800, 
                mb: 1, 
                color: 'text.primary',
                minWidth: 0,
                overflowWrap: 'break-word',
                wordBreak: 'break-word'
              }}
            >
              {place.name}
            </Typography>
            
            <Box sx={{ display: 'flex', gap: 1, mb: 2, flexWrap: 'wrap', minWidth: 0 }}>
              <Chip 
                icon={getActivityIcon(place.category)}
                label={place.category}
                size="small"
                sx={{ fontWeight: 700, borderRadius: 2, bgcolor: 'background.default', border: '1px solid', borderColor: 'divider' }}
              />
              <Chip 
                label={place.city}
                size="small"
                sx={{ fontWeight: 700, borderRadius: 2, bgcolor: 'primary.lighter', color: 'primary.main' }}
              />
            </Box>

            <Typography 
              variant="body2" 
              color="text.secondary" 
              sx={{ 
                mb: 2, 
                lineHeight: 1.6, 
                minWidth: 0,
                overflowWrap: 'break-word',
                wordBreak: 'break-word'
              }}
            >
              {place.description}
            </Typography>
          </Box>

          <Button
            variant="outlined"
            color="primary"
            fullWidth
            startIcon={<AddLocIcon />}
            onClick={() => onAddToPlan(place)}
            sx={{ 
              mt: 'auto',
              borderRadius: 2.5, 
              fontWeight: 700, 
              py: 1.2,
              borderWidth: 2,
              '&:hover': {
                borderWidth: 2,
                bgcolor: 'primary.main',
                color: 'white'
              }
            }}
          >
            Plana Əlavə Et
          </Button>
        </CardContent>
      </Card>
    </Grid>
  );
}

export default PlaceCard;
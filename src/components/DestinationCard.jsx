import React from 'react';
import { Grid, Card, CardMedia, CardContent, Typography, Box, Button, Chip } from '@mui/material';
import { LocationOn as LocIcon, ArrowForward as ArrowIcon } from '@mui/icons-material';

function DestinationCard({ dest, getActivityIcon, onPlan }) {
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
            image={dest.imageUrl}
            alt={dest.title}
            className="card-media"
            sx={{ 
              height: '100%', 
              objectFit: 'cover',
              transition: 'transform 0.6s cubic-bezier(0.4, 0, 0.2, 1)' 
            }}
          />
        </Box>

        <CardContent sx={{ display: 'flex', flexDirection: 'column', flexGrow: 1, p: 3, justifyContent: 'space-between', minWidth: 0 }}>
          <Box sx={{ minWidth: 0 }}>
            <Typography 
              variant="h6" 
              sx={{ 
                fontWeight: 800, 
                mb: 1, 
                color: 'text.primary', 
                display: 'flex', 
                alignItems: 'center', 
                gap: 1,
                minWidth: 0,
                overflowWrap: 'break-word',
                wordBreak: 'break-word'
              }}
            >
              <LocIcon color="primary" fontSize="small" sx={{ flexShrink: 0 }} />
              {dest.title}
            </Typography>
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
              {dest.description}
            </Typography>

            {dest.activities && dest.activities.length > 0 && (
              <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1, mb: 2, minWidth: 0 }}>
                {dest.activities.map((act, idx) => (
                  <Chip
                    key={idx}
                    icon={getActivityIcon(act.type)}
                    label={act.name}
                    size="small"
                    sx={{ 
                      bgcolor: 'background.default', 
                      fontWeight: 600, 
                      borderRadius: 2,
                      border: '1px solid',
                      borderColor: 'divider',
                      maxWidth: '100%',
                      '& .MuiChip-label': { overflow: 'hidden', textOverflow: 'ellipsis' }
                    }}
                  />
                ))}
              </Box>
            )}
          </Box>

          <Button
            variant="contained"
            fullWidth
            endIcon={<ArrowIcon />}
            onClick={() => onPlan(dest)}
            sx={{ 
              mt: 'auto',
              borderRadius: 2.5, 
              fontWeight: 700, 
              py: 1.2,
              boxShadow: '0 8px 20px rgba(25, 118, 210, 0.25)',
              '&:hover': {
                boxShadow: '0 12px 25px rgba(25, 118, 210, 0.4)'
              }
            }}
          >
            Planlarımıza Əlavə Et
          </Button>
        </CardContent>
      </Card>
    </Grid>
  );
}

export default DestinationCard;
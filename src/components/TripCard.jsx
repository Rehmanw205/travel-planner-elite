import React from 'react';
import { Grid, Card, CardMedia, CardContent, Typography, Box, Chip, IconButton, Tooltip } from '@mui/material';
import { FlightTakeoff as FlightIcon, Delete as DeleteIcon, CalendarToday as CalendarIcon, AttachMoney as MoneyIcon } from '@mui/icons-material';

function TripCard({ trip, getActivityIcon, onDelete }) {
  return (
    // xs={12} ilə hər kart tam eni tutur və alt-alta sıralanır. 
    // maxWidth verərək həddindən artıq uzanmasının qarşısını alırıq və mərkəzə yığırıq.
    <Grid item xs={12} sx={{ display: 'flex', justifyContent: 'center', minWidth: 0, width: '100%' }}>
      <Card 
        sx={{ 
          width: '100%',
          maxWidth: '750px', // Kartın maksimum genişliyi (istəyə görə dəyişə bilərsən)
          minWidth: 0,
          display: 'flex', 
          flexDirection: 'column', 
          borderRadius: 4, 
          overflow: 'hidden', 
          boxShadow: '0 12px 40px rgba(0,0,0,0.08)',
          border: '1px solid',
          borderColor: 'divider',
          transition: 'all 0.4s cubic-bezier(0.4, 0, 0.2, 1)',
          position: 'relative',
          '&:hover': {
            transform: 'translateY(-6px)',
            boxShadow: '0 20px 50px rgba(0,0,0,0.12)',
            '& .card-media': {
              transform: 'scale(1.04)'
            }
          }
        }}
      >
        {/* Şəkil hissəsi - böyüdülmüş formada (height: 240px edə bilərik) */}
        <Box sx={{ overflow: 'hidden', position: 'relative', height: 240, flexShrink: 0 }}>
          <CardMedia
            component="img"
            image={trip.imageUrl || 'https://images.unsplash.com/photo-1488646953014-85cb44e25828?auto=format&fit=crop&w=800&q=80'}
            alt={trip.destination}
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
              bgcolor: 'rgba(211, 47, 47, 0.85)', 
              backdropFilter: 'blur(8px)',
              color: 'white',
              borderRadius: 3,
              transition: 'all 0.2s ease',
              '&:hover': { bgcolor: 'error.main', transform: 'scale(1.1)' }
            }}
          >
            <Tooltip title="Planı Sil">
              <IconButton onClick={() => onDelete(trip.id)} sx={{ color: 'white', p: 1 }}>
                <DeleteIcon fontSize="small" />
              </IconButton>
            </Tooltip>
          </Box>
        </Box>

        <CardContent sx={{ display: 'flex', flexDirection: 'column', p: 3.5, justifyContent: 'space-between', minWidth: 0 }}>
          <Box sx={{ minWidth: 0 }}>
            <Typography 
              variant="h5" // Başlığı bir az daha böyük etdik
              sx={{ 
                fontWeight: 800, 
                mb: 1.5, 
                color: 'text.primary', 
                display: 'flex', 
                alignItems: 'center', 
                gap: 1.5,
                minWidth: 0,
                overflowWrap: 'break-word',
                wordBreak: 'break-word'
              }}
            >
              <FlightIcon color="primary" sx={{ fontSize: '28px', flexShrink: 0 }} />
              {trip.destination}
            </Typography>

            {(trip.startDate || trip.budget) && (
              <Box sx={{ display: 'flex', gap: 3, mb: 2, color: 'text.secondary', fontSize: '0.95rem', fontWeight: 600, flexWrap: 'wrap', minWidth: 0 }}>
                {trip.startDate && (
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                    <CalendarIcon color="action" />
                    {trip.startDate}
                  </Box>
                )}
                {trip.budget && (
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                    <MoneyIcon color="action" />
                    {trip.budget} $
                  </Box>
                )}
              </Box>
            )}

            {trip.activities && trip.activities.length > 0 && (
              <Box sx={{ mt: 1.5, minWidth: 0 }}>
                <Typography variant="subtitle1" sx={{ fontWeight: 700, mb: 1, color: 'text.primary', fontSize: '0.95rem' }}>
                  Aktivitlər:
                </Typography>
                <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1, minWidth: 0 }}>
                  {trip.activities.map((act, idx) => (
                    <Chip
                      key={idx}
                      icon={getActivityIcon(act.type)}
                      label={act.name}
                      sx={{ 
                        bgcolor: 'background.default', 
                        fontWeight: 600, 
                        borderRadius: 2,
                        border: '1px solid',
                        borderColor: 'divider',
                        py: 0.5,
                        maxWidth: '100%',
                        '& .MuiChip-label': { overflow: 'hidden', textOverflow: 'ellipsis' }
                      }}
                    />
                  ))}
                </Box>
              </Box>
            )}
          </Box>
        </CardContent>
      </Card>
    </Grid>
  );
}

export default TripCard;
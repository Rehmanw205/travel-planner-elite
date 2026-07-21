import React from 'react';
import { AppBar, Toolbar, Typography, Button, Box, Container, Avatar } from '@mui/material';
import { FlightTakeoff as FlightIcon, Logout as LogoutIcon, Person as PersonIcon } from '@mui/icons-material';
import { useAuth } from '../hooks/useAuth';
import { useNavigate, Link } from 'react-router-dom';

function Navbar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  return (
    <AppBar 
      position="sticky" 
      elevation={0}
      sx={{ 
        bgcolor: 'rgba(255, 255, 255, 0.85)',
        backdropFilter: 'blur(16px)',
        WebkitBackdropFilter: 'blur(16px)',
        borderBottom: '1px solid',
        borderColor: 'divider',
        color: 'text.primary',
        transition: 'all 0.3s ease'
      }}
    >
      <Container maxWidth="lg">
        <Toolbar sx={{ justifyContent: 'space-between', px: { xs: 0 }, minHeight: '75px' }}>
          <Box 
            component={Link} 
            to="/" 
            sx={{ 
              display: 'flex', 
              alignItems: 'center', 
              gap: 1.5, 
              textDecoration: 'none', 
              color: 'text.primary',
              '&:hover': { opacity: 0.95 }
            }}
          >
            <Box 
              sx={{ 
                p: 1.2, 
                background: 'linear-gradient(135deg, #1976d2 0%, #42a5f5 100%)', 
                color: 'white', 
                borderRadius: 3, 
                display: 'flex', 
                boxShadow: '0 8px 25px rgba(25, 118, 210, 0.35)',
                transform: 'rotate(-5deg)',
                transition: 'transform 0.3s ease',
                '&:hover': { transform: 'rotate(0deg) scale(1.05)' }
              }}
            >
              <FlightIcon />
            </Box>
            <Box>
              <Typography variant="h6" sx={{ fontWeight: 900, letterSpacing: '-0.5px', lineHeight: 1.1 }}>
                TravelPlanner
              </Typography>
              <Typography variant="caption" sx={{ color: 'primary.main', fontWeight: 800, letterSpacing: 1.5, textTransform: 'uppercase' }}>
                Elite Hub
              </Typography>
            </Box>
          </Box>

          <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
            {user ? (
              <>
                <Box 
                  sx={{ 
                    display: { xs: 'none', sm: 'flex' }, 
                    alignItems: 'center', 
                    gap: 1.5, 
                    px: 2.2, 
                    py: 0.8, 
                    bgcolor: 'background.default', 
                    borderRadius: 4, 
                    border: '1px solid', 
                    borderColor: 'divider',
                    boxShadow: 'inset 0 2px 4px rgba(0,0,0,0.02)'
                  }}
                >
                  <Avatar sx={{ width: 28, height: 28, bgcolor: 'primary.main', fontSize: '0.85rem', fontWeight: 800 }}>
                    {user.name ? user.name.charAt(0).toUpperCase() : <PersonIcon fontSize="small" />}
                  </Avatar>
                  <Typography variant="body2" sx={{ fontWeight: 700 }}>
                    {user.name || user.email}
                  </Typography>
                </Box>
                <Button 
                  variant="outlined" 
                  color="error" 
                  size="small"
                  startIcon={<LogoutIcon />}
                  onClick={() => { logout(); navigate('/login'); }}
                  sx={{ 
                    borderRadius: 3, 
                    fontWeight: 700, 
                    px: 2.5,
                    py: 1,
                    borderColor: 'error.main',
                    '&:hover': { bgcolor: 'error.lighter', transform: 'translateY(-2px)' },
                    transition: 'all 0.2s ease'
                  }}
                >
                  Çıxış
                </Button>
              </>
            ) : (
              <>
                <Button 
                  component={Link} 
                  to="/login" 
                  variant="text" 
                  sx={{ 
                    fontWeight: 700, 
                    borderRadius: 3, 
                    px: 3, 
                    py: 1,
                    color: 'text.primary',
                    '&:hover': { bgcolor: 'action.hover' }
                  }}
                >
                  Daxil ol
                </Button>
                <Button 
                  component={Link} 
                  to="/signup" 
                  variant="contained" 
                  sx={{ 
                    borderRadius: 3, 
                    fontWeight: 800, 
                    px: 3.5, 
                    py: 1.1,
                    background: 'linear-gradient(135deg, #ff4081 0%, #f50057 100%)',
                    boxShadow: '0 10px 25px rgba(255, 64, 129, 0.4)',
                    '&:hover': { 
                      background: 'linear-gradient(135deg, #f50057 0%, #c51162 100%)',
                      transform: 'translateY(-2px)',
                      boxShadow: '0 15px 30px rgba(255, 64, 129, 0.55)'
                    },
                    transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)'
                  }}
                >
                  Qeydiyyat
                </Button>
              </>
            )}
          </Box>
        </Toolbar>
      </Container>
    </AppBar>
  );
}

export default Navbar;
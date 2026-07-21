import React, { useState } from 'react';
import { Container, Box, Typography, TextField, Button, Paper, Link as MuiLink } from '@mui/material';
import { FlightTakeoff as FlightIcon, Login as LoginIcon } from '@mui/icons-material';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';
import api from '../services/api';

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    try {
      const res = await api.get(`/users?email=${email}&password=${password}`);
      if (res.data.length > 0) {
        login(res.data[0]);
        navigate('/');
      } else {
        setError('Email və ya şifrə yanlışdır.');
      }
    } catch (err) {
      setError('Giriş zamanı xəta baş verdi.');
    }
  };

  return (
    <Container maxWidth="xs" sx={{ mt: 8, mb: 8, display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
      <Paper 
        elevation={0}
        sx={{ 
          p: 4.5, 
          width: '100%', 
          borderRadius: 4, 
          border: '1px solid', 
          borderColor: 'divider',
          boxShadow: '0 20px 40px rgba(0,0,0,0.06)',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center'
        }}
      >
        <Box 
          sx={{ 
            bgcolor: 'primary.main', 
            color: 'white', 
            p: 1.5, 
            borderRadius: 3, 
            mb: 2.5,
            boxShadow: '0 10px 25px rgba(25, 118, 210, 0.4)'
          }}
        >
          <FlightIcon fontSize="large" />
        </Box>

        <Typography variant="h4" sx={{ fontWeight: 900, mb: 1, textAlign: 'center' }}>
          Xoş Gəlmisiniz! 👋
        </Typography>
        <Typography variant="body2" color="text.secondary" sx={{ mb: 3.5, textAlign: 'center' }}>
          Səyahətlərinizi idarə etmək üçün daxil olun
        </Typography>

        {error && (
          <Box sx={{ width: '100%', mb: 2, p: 1.5, bgcolor: 'error.lighter', color: 'error.main', borderRadius: 2, fontSize: '0.875rem', fontWeight: 600, textAlign: 'center' }}>
            {error}
          </Box>
        )}

        <Box component="form" onSubmit={handleSubmit} sx={{ width: '100%' }}>
          <TextField
            required
            margin="normal"
            fullWidth
            label="Email ünvanı"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            sx={{ mb: 2, '& .MuiOutlinedInput-root': { borderRadius: 3 } }}
          />
          <TextField
            required
            margin="normal"
            fullWidth
            label="Şifrə"
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            sx={{ mb: 3, '& .MuiOutlinedInput-root': { borderRadius: 3 } }}
          />
          <Button
            type="submit"
            fullWidth
            variant="contained"
            size="large"
            startIcon={<LoginIcon />}
            sx={{ 
              py: 1.5, 
              borderRadius: 3, 
              fontWeight: 800, 
              boxShadow: '0 10px 25px rgba(25, 118, 210, 0.35)',
              '&:hover': { boxShadow: '0 15px 30px rgba(25, 118, 210, 0.5)' },
              transition: 'all 0.3s ease'
            }}
          >
            Daxil Ol
          </Button>
        </Box>

        <Box sx={{ mt: 3, textAlign: 'center' }}>
          <Typography variant="body2" color="text.secondary">
            Hesabınız yoxdur?{' '}
            <MuiLink component={Link} to="/signup" sx={{ fontWeight: 700, textDecoration: 'none', color: 'primary.main' }}>
              Qeydiyyatdan keçin
            </MuiLink>
          </Typography>
        </Box>
      </Paper>
    </Container>
  );
};

export default Login;
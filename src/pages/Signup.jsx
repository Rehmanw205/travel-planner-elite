import React, { useState } from 'react';
import { Container, Box, Typography, TextField, Button, Paper, Link as MuiLink } from '@mui/material';
import { FlightTakeoff as FlightIcon, PersonAdd as PersonAddIcon } from '@mui/icons-material';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';
import api from '../services/api';

const SignUp = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    try {
      // 1. Əvvəlcə bu emailin bazada olub-olmadığını yoxlayırıq
      const checkRes = await api.get(`/users?email=${email}`);
      if (checkRes.data && checkRes.data.length > 0) {
        setError('Bu email artıq qeydiyyatdan keçib.');
        return;
      }

      // 2. Yeni istifadəçini db.json-a əlavə edirik
      const res = await api.post('/users', { name, email, password });
      
      if (res && res.data) {
        try {
          // 3. Kontekstdəki login funksiyasını çağırırıq
          login(res.data);
          navigate('/');
        } catch (loginErr) {
          // Əgər login funksiyasında problem olarsa, məlumat bazaya yazılıb amma 
          // avtomatik giriş alınmırsa, birbaşa Login səhifəsinə yönləndiririk
          console.error("Login xətası:", loginErr);
          navigate('/signin');
        }
      }
    } catch (err) {
      console.error("Qeydiyyat xətası:", err);
      setError('Qeydiyyat zamanı xəta baş verdi.');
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
            bgcolor: 'secondary.main', 
            color: 'white', 
            p: 1.5, 
            borderRadius: 3, 
            mb: 2.5,
            boxShadow: '0 10px 25px rgba(156, 39, 176, 0.4)'
          }}
        >
          <FlightIcon fontSize="large" />
        </Box>

        <Typography variant="h4" sx={{ fontWeight: 900, mb: 1, textAlign: 'center' }}>
          Hesab Yarat 🚀
        </Typography>
        <Typography variant="body2" color="text.secondary" sx={{ mb: 3.5, textAlign: 'center' }}>
          Səyahətləri planlamağa dərhal başla
        </Typography>

        {error && (
          <Box sx={{ width: '100%', mb: 2, p: 1.5, bgcolor: 'rgba(211, 47, 47, 0.08)', color: 'error.main', borderRadius: 2, fontSize: '0.875rem', fontWeight: 600, textAlign: 'center' }}>
            {error}
          </Box>
        )}

        <Box component="form" onSubmit={handleSubmit} sx={{ width: '100%' }}>
          <TextField
            required
            margin="normal"
            fullWidth
            label="Ad və Soyad"
            value={name}
            onChange={(e) => setName(e.target.value)}
            sx={{ mb: 2, '& .MuiOutlinedInput-root': { borderRadius: 3 } }}
          />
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
            color="secondary"
            size="large"
            startIcon={<PersonAddIcon />}
            sx={{ 
              py: 1.5, 
              borderRadius: 3, 
              fontWeight: 800, 
              boxShadow: '0 10px 25px rgba(156, 39, 176, 0.35)',
              '&:hover': { boxShadow: '0 15px 30px rgba(156, 39, 176, 0.5)' },
              transition: 'all 0.3s ease'
            }}
          >
            Qeydiyyatdan Keç
          </Button>
        </Box>

        <Box sx={{ mt: 3, textAlign: 'center' }}>
          <Typography variant="body2" color="text.secondary">
            Artıq hesabınız var?{' '}
            <MuiLink component={Link} to="/signin" sx={{ fontWeight: 700, textDecoration: 'none', color: 'secondary.main' }}>
              Daxil olun
            </MuiLink>
          </Typography>
        </Box>
      </Paper>
    </Container>
  );
};

export default SignUp;
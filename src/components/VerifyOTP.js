import React, { useState } from 'react';
import {
  Container,
  Paper,
  TextField,
  Button,
  Typography,
  Box,
  Alert
} from '@mui/material';
import { useNavigate, useLocation } from 'react-router-dom';
import axios from 'axios';

const VerifyOTP = () => {
  const [otp, setOtp] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();
  
  const email = location.state?.email;

  const handleVerify = async (e) => {
    e.preventDefault();
    
    try {
      setError('');
      setLoading(true);
      
      const response = await axios.post('http://localhost:5000/api/auth/verify-otp', {
        email,
        otp
      });
      
      alert(response.data.message);
      navigate('/login');
    } catch (error) {
      setError(error.response?.data?.message || 'Verification failed');
    }
    setLoading(false);
  };

  const handleResend = async () => {
    try {
      await axios.post('http://localhost:5000/api/auth/resend-otp', { email });
      alert('New OTP sent to your email!');
    } catch (error) {
      setError('Failed to resend OTP');
    }
  };

  if (!email) {
    return (
      <Container>
        <Typography>No email found. Please register again.</Typography>
      </Container>
    );
  }

  return (
    <Container component="main" maxWidth="xs">
      <Box sx={{ marginTop: 8, display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
        <Paper elevation={8} sx={{ padding: 4, width: '100%', background: 'linear-gradient(145deg, #1a1a1a 0%, #2a2a2a 100%)' }}>
          <Typography component="h1" variant="h4" sx={{ mb: 3, color: '#00ff88', textAlign: 'center' }}>
            Verify Email
          </Typography>
          
          <Typography variant="body1" sx={{ mb: 3, textAlign: 'center', color: '#ccc' }}>
            We sent a 6-digit OTP to:<br />
            <strong>{email}</strong>
          </Typography>
          
          {error && <Alert severity="error" sx={{ mb: 2 }}>{error}</Alert>}
          
          <Box component="form" onSubmit={handleVerify}>
            <TextField
              margin="normal"
              required
              fullWidth
              label="Enter 6-digit OTP"
              value={otp}
              onChange={(e) => setOtp(e.target.value)}
              inputProps={{ maxLength: 6 }}
              sx={{
                '& .MuiOutlinedInput-root': {
                  '& fieldset': { borderColor: '#444' },
                  '&:hover fieldset': { borderColor: '#00ff88' },
                }
              }}
            />
            <Button
              type="submit"
              fullWidth
              variant="contained"
              sx={{
                mt: 3,
                mb: 2,
                py: 1.5,
                background: 'linear-gradient(45deg, #00ff88 30%, #00cc66 90%)',
                fontSize: '1.1rem'
              }}
              disabled={loading}
            >
              {loading ? 'Verifying...' : 'Verify OTP'}
            </Button>
          </Box>
          
          <Button
            fullWidth
            variant="outlined"
            onClick={handleResend}
            sx={{
              color: '#00ff88',
              borderColor: '#00ff88',
              '&:hover': { borderColor: '#00cc66' }
            }}
          >
            Resend OTP
          </Button>
        </Paper>
      </Box>
    </Container>
  );
};

export default VerifyOTP;
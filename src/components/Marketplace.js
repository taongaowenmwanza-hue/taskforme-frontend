import React, { useState, useEffect } from 'react';
import {
  Container,
  Typography,
  Button,
  Box,
  AppBar,
  Toolbar,
  Grid,
  Card,
  CardContent,
  Chip,
  IconButton,
  alpha
} from '@mui/material';
import { Logout, ArrowForward, CheckCircle, Star } from '@mui/icons-material';
import { useAuth } from '../contexts/AuthContext';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';

const Marketplace = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [featuredTaskers, setFeaturedTaskers] = useState([]);
  const [services, setServices] = useState([]);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const [taskersRes, servicesRes] = await Promise.all([
        axios.get('http://localhost:5000/api/taskers/verified'),
        axios.get('http://localhost:5000/api/services')
      ]);
      setFeaturedTaskers(taskersRes.data.slice(0, 3));
      setServices(servicesRes.data.slice(0, 6));
    } catch (error) {
      console.error('Error fetching data:', error);
      // Fallback data
      setServices([
        { id: 1, name: 'Home Cleaning', category: 'cleaning', description: 'Professional cleaning services', icon: '🧹' },
        { id: 2, name: 'Plumbing', category: 'repairs', description: 'Expert plumbing solutions', icon: '🔧' },
        { id: 3, name: 'Delivery', category: 'delivery', description: 'Quick and reliable delivery', icon: '🚗' },
        { id: 4, name: 'Electrical', category: 'repairs', description: 'Safe electrical work', icon: '⚡' },
        { id: 5, name: 'Assembly', category: 'assembly', description: 'Furniture assembly', icon: '🛠️' },
        { id: 6, name: 'Shopping', category: 'shopping', description: 'Grocery shopping', icon: '🛒' }
      ]);
    }
  };

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const ServiceCard = ({ service }) => (
    <Card 
      sx={{ 
        height: '100%',
        background: 'rgba(255, 255, 255, 0.02)',
        border: '1px solid rgba(255, 255, 255, 0.1)',
        backdropFilter: 'blur(10px)',
        transition: 'all 0.3s ease',
        cursor: 'pointer',
        '&:hover': {
          transform: 'translateY(-4px)',
          borderColor: 'rgba(0, 255, 136, 0.3)',
          boxShadow: '0 8px 32px rgba(0, 255, 136, 0.1)',
          background: 'rgba(0, 255, 136, 0.05)'
        }
      }}
      onClick={() => navigate('/post-task')}
    >
      <CardContent sx={{ p: 3, textAlign: 'center' }}>
        <Typography variant="h3" sx={{ mb: 2, fontSize: '2.5rem' }}>
          {service.icon}
        </Typography>
        <Typography 
          variant="h6" 
          sx={{ 
            color: '#00ff88', 
            mb: 1,
            fontFamily: '"Inter", sans-serif',
            fontWeight: 600
          }}
        >
          {service.name}
        </Typography>
        <Typography 
          variant="body2" 
          sx={{ 
            color: 'rgba(255, 255, 255, 0.7)',
            fontFamily: '"Inter", sans-serif',
            lineHeight: 1.6
          }}
        >
          {service.description}
        </Typography>
      </CardContent>
    </Card>
  );

  const TaskerCard = ({ tasker }) => (
    <Card 
      sx={{ 
        background: 'rgba(255, 255, 255, 0.02)',
        border: '1px solid rgba(255, 255, 255, 0.1)',
        backdropFilter: 'blur(10px)'
      }}
    >
      <CardContent sx={{ p: 2.5 }}>
        <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
          <Box
            sx={{
              width: 48,
              height: 48,
              borderRadius: '50%',
              background: 'linear-gradient(45deg, #00ff88, #00cc66)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: '#000',
              fontWeight: 600,
              fontSize: '1rem',
              mr: 2
            }}
          >
            {tasker.name ? tasker.name.split(' ').map(n => n[0]).join('') : 'TB'}
          </Box>
          <Box sx={{ flexGrow: 1 }}>
            <Typography 
              variant="subtitle1" 
              sx={{ 
                color: '#fff',
                fontFamily: '"Inter", sans-serif',
                fontWeight: 600
              }}
            >
              {tasker.name || 'Tasker Name'}
            </Typography>
            <Box sx={{ display: 'flex', alignItems: 'center' }}>
              <Star sx={{ fontSize: 16, color: '#ffd700', mr: 0.5 }} />
              <Typography 
                variant="body2" 
                sx={{ 
                  color: 'rgba(255, 255, 255, 0.7)',
                  fontFamily: '"Inter", sans-serif'
                }}
              >
                {tasker.rating || '4.8'} • {tasker.completed_tasks || '24'} tasks
              </Typography>
            </Box>
          </Box>
          <CheckCircle sx={{ color: '#00ff88', fontSize: 20 }} />
        </Box>
        
        <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1, mb: 2 }}>
          {(tasker.skills || ['Cleaning', 'Repairs']).slice(0, 2).map((skill, index) => (
            <Chip
              key={index}
              label={skill}
              size="small"
              sx={{
                background: 'rgba(0, 255, 136, 0.1)',
                color: '#00ff88',
                border: '1px solid rgba(0, 255, 136, 0.3)',
                fontSize: '0.75rem',
                height: 24
              }}
            />
          ))}
        </Box>
        
        <Button
          fullWidth
          variant="outlined"
          size="small"
          onClick={() => navigate('/post-task')}
          sx={{
            color: '#00ff88',
            borderColor: 'rgba(0, 255, 136, 0.3)',
            '&:hover': {
              borderColor: '#00ff88',
              background: 'rgba(0, 255, 136, 0.1)'
            }
          }}
        >
          Hire Tasker
        </Button>
      </CardContent>
    </Card>
  );

  return (
    <Box sx={{ 
      minHeight: '100vh', 
      background: 'linear-gradient(135deg, #0a0a0a 0%, #1a1a1a 50%, #0a0a0a 100%)',
      fontFamily: '"Inter", sans-serif'
    }}>
      {/* Header */}
      <AppBar 
        position="static" 
        sx={{ 
          background: 'rgba(10, 10, 10, 0.8)',
          backdropFilter: 'blur(20px)',
          borderBottom: '1px solid rgba(255, 255, 255, 0.1)'
        }}
      >
        <Toolbar>
          <Typography 
            variant="h5" 
            sx={{ 
              flexGrow: 1, 
              color: '#00ff88',
              fontFamily: '"Inter", sans-serif',
              fontWeight: 700,
              letterSpacing: '-0.02em'
            }}
          >
            TaskForMe
          </Typography>
          <Button 
            onClick={() => navigate('/dashboard')}
            sx={{ 
              color: 'rgba(255, 255, 255, 0.8)',
              mr: 2,
              fontFamily: '"Inter", sans-serif',
              fontWeight: 500
            }}
          >
            Dashboard
          </Button>
          <IconButton 
            onClick={handleLogout} 
            sx={{ color: 'rgba(255, 255, 255, 0.6)' }}
          >
            <Logout />
          </IconButton>
        </Toolbar>
      </AppBar>

      <Container sx={{ py: 6 }}>
        {/* Hero Section */}
        <Box sx={{ textAlign: 'center', mb: 8 }}>
          <Typography 
            variant="h2" 
            sx={{ 
              color: '#fff',
              fontFamily: '"Inter", sans-serif',
              fontWeight: 700,
              letterSpacing: '-0.02em',
              mb: 2,
              fontSize: { xs: '2.5rem', md: '3.5rem' }
            }}
          >
            Find Trusted Help
            <Box 
              component="span" 
              sx={{ 
                color: '#00ff88',
                display: 'block'
              }}
            >
              For Any Task
            </Box>
          </Typography>
          <Typography 
            variant="h6" 
            sx={{ 
              color: 'rgba(255, 255, 255, 0.7)',
              fontFamily: '"Inter", sans-serif',
              fontWeight: 400,
              mb: 4,
              maxWidth: '600px',
              mx: 'auto',
              lineHeight: 1.6
            }}
          >
            Connect with verified professionals for all your home services and errands. Quality guaranteed.
          </Typography>
          <Button
            variant="contained"
            size="large"
            onClick={() => navigate('/post-task')}
            endIcon={<ArrowForward />}
            sx={{
              background: 'linear-gradient(45deg, #00ff88, #00cc66)',
              px: 4,
              py: 1.5,
              fontSize: '1.1rem',
              fontFamily: '"Inter", sans-serif',
              fontWeight: 600,
              '&:hover': {
                background: 'linear-gradient(45deg, #00cc66, #009944)',
                transform: 'translateY(-2px)'
              }
            }}
          >
            Post a Task
          </Button>
        </Box>

        {/* Services Grid */}
        <Box sx={{ mb: 8 }}>
          <Typography 
            variant="h4" 
            sx={{ 
              color: '#fff',
              fontFamily: '"Inter", sans-serif',
              fontWeight: 600,
              mb: 1,
              textAlign: 'center'
            }}
          >
            Popular Services
          </Typography>
          <Typography 
            variant="body1" 
            sx={{ 
              color: 'rgba(255, 255, 255, 0.6)',
              fontFamily: '"Inter", sans-serif',
              textAlign: 'center',
              mb: 4
            }}
          >
            Choose from our most requested services
          </Typography>
          
          <Grid container spacing={3}>
            {services.map((service) => (
              <Grid item xs={12} sm={6} md={4} key={service.id}>
                <ServiceCard service={service} />
              </Grid>
            ))}
          </Grid>
        </Box>

        {/* Featured Taskers */}
        <Box sx={{ mb: 6 }}>
          <Typography 
            variant="h4" 
            sx={{ 
              color: '#fff',
              fontFamily: '"Inter", sans-serif',
              fontWeight: 600,
              mb: 1,
              textAlign: 'center'
            }}
          >
            Verified Professionals
          </Typography>
          <Typography 
            variant="body1" 
            sx={{ 
              color: 'rgba(255, 255, 255, 0.6)',
              fontFamily: '"Inter", sans-serif',
              textAlign: 'center',
              mb: 4
            }}
          >
            Trusted by the community
          </Typography>
          
          <Grid container spacing={3}>
            {featuredTaskers.length > 0 ? (
              featuredTaskers.map((tasker, index) => (
                <Grid item xs={12} md={4} key={tasker.id || index}>
                  <TaskerCard tasker={tasker} />
                </Grid>
              ))
            ) : (
              // Fallback taskers
              [1, 2, 3].map((item) => (
                <Grid item xs={12} md={4} key={item}>
                  <TaskerCard tasker={{}} />
                </Grid>
              ))
            )}
          </Grid>
        </Box>

        {/* CTA Section */}
        <Box 
          sx={{ 
            textAlign: 'center',
            background: 'rgba(0, 255, 136, 0.05)',
            border: '1px solid rgba(0, 255, 136, 0.2)',
            borderRadius: 2,
            p: 6
          }}
        >
          <Typography 
            variant="h5" 
            sx={{ 
              color: '#fff',
              fontFamily: '"Inter", sans-serif',
              fontWeight: 600,
              mb: 2
            }}
          >
            Ready to get started?
          </Typography>
          <Typography 
            variant="body1" 
            sx={{ 
              color: 'rgba(255, 255, 255, 0.7)',
              fontFamily: '"Inter", sans-serif',
              mb: 3
            }}
          >
            Post your task and get quotes from verified professionals in minutes.
          </Typography>
          <Button
            variant="contained"
            size="large"
            onClick={() => navigate('/post-task')}
            sx={{
              background: 'linear-gradient(45deg, #00ff88, #00cc66)',
              px: 4,
              fontFamily: '"Inter", sans-serif',
              fontWeight: 600
            }}
          >
            Get Started Today
          </Button>
        </Box>
      </Container>
    </Box>
  );
};

export default Marketplace;
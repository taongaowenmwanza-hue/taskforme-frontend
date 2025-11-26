import React, { useState, useEffect } from 'react';
import {
  Container,
  Paper,
  Typography,
  Button,
  Box,
  AppBar,
  Toolbar,
  IconButton,
  Grid,
  Card,
  CardContent,
  Chip,
  Rating,
  Tabs,
  Tab,
  List,
  ListItem,
  ListItemText,
  ListItemIcon,
  Divider,
  Avatar
} from '@mui/material';
import { 
  ArrowBack, 
  VerifiedUser, 
  Star, 
  LocationOn, 
  Work, 
  CalendarToday,
  Payment,
  Security,
  ThumbUp,
  Chat
} from '@mui/icons-material';
import { useAuth } from '../contexts/AuthContext';
import { useNavigate, useParams } from 'react-router-dom';

const TaskerProfile = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const { taskerId } = useParams();
  const [activeTab, setActiveTab] = useState(0);
  const [tasker, setTasker] = useState(null);

  // Mock data - in real app, this would come from API
  useEffect(() => {
    // Simulate API call
    const mockTasker = {
      id: 1,
      name: 'John Banda',
      rating: 4.9,
      completedTasks: 47,
      responseRate: 98,
      responseTime: 'Within 1 hour',
      memberSince: '2024',
      verified: true,
      location: 'Lusaka, Zambia',
      skills: ['Plumbing', 'Electrical Work', 'Carpentry', 'Painting'],
      specialties: ['Home Repairs', 'Installation', 'Emergency Fixes'],
      about: `I'm a certified plumber and electrician with over 5 years of experience serving the Lusaka community. I take pride in providing reliable, quality work and building long-term relationships with my clients.`,
      
      services: [
        { name: 'Plumbing Repairs', price: 'ZMW 150-300', description: 'Leaky faucets, pipe repairs, toilet installation' },
        { name: 'Electrical Work', price: 'ZMW 200-400', description: 'Wiring, socket installation, lighting setup' },
        { name: 'Carpentry', price: 'ZMW 100-250', description: 'Furniture repair, shelving, minor woodwork' },
        { name: 'Painting', price: 'ZMW 300-600', description: 'Room painting, wall preparation, finishing' }
      ],
      
      reviews: [
        { user: 'Sarah M.', rating: 5, comment: 'John fixed our leaking pipes quickly and professionally. Highly recommended!', date: '2 weeks ago' },
        { user: 'Mike T.', rating: 5, comment: 'Excellent electrical work. Very knowledgeable and fair pricing.', date: '1 month ago' },
        { user: 'Lisa K.', rating: 4, comment: 'Good carpentry work. Would hire again for future projects.', date: '2 months ago' },
        { user: 'David P.', rating: 5, comment: 'Emergency plumbing service at 10 PM! Saved us from major water damage.', date: '3 months ago' }
      ],
      
      certifications: [
        'Certified Plumber - Technical Education Council',
        'Electrical Safety Certification',
        'First Aid Certified',
        'TaskForMe Verified Pro'
      ],
      
      availability: [
        'Monday: 8:00 AM - 6:00 PM',
        'Tuesday: 8:00 AM - 6:00 PM',
        'Wednesday: 8:00 AM - 6:00 PM',
        'Thursday: 8:00 AM - 6:00 PM',
        'Friday: 8:00 AM - 6:00 PM',
        'Saturday: 9:00 AM - 2:00 PM',
        'Sunday: Emergency Only'
      ]
    };
    
    setTasker(mockTasker);
  }, [taskerId]);

  const handleHire = () => {
    navigate('/post-task', { 
      state: { preferredTasker: tasker?.name } 
    });
  };

  const handleMessage = () => {
    // In real app, this would open chat
    alert(`Messaging feature coming soon! You'll be able to chat with ${tasker?.name} directly.`);
  };

  if (!tasker) {
    return (
      <Container>
        <Typography>Loading Tasker profile...</Typography>
      </Container>
    );
  }

  return (
    <Box sx={{ flexGrow: 1, minHeight: '100vh', background: 'linear-gradient(135deg, #0a0a0a 0%, #1a1a2e 50%, #16213e 100%)' }}>
      <AppBar position="static" sx={{ background: 'transparent', boxShadow: 'none', borderBottom: '1px solid #333' }}>
        <Toolbar>
          <IconButton onClick={() => navigate('/marketplace')} sx={{ color: '#00ff88', mr: 2 }}>
            <ArrowBack />
          </IconButton>
          <Typography variant="h6" component="div" sx={{ flexGrow: 1, color: '#00ff88' }}>
            Tasker Profile
          </Typography>
        </Toolbar>
      </AppBar>

      <Container sx={{ mt: 4, mb: 4 }}>
        <Grid container spacing={3}>
          {/* Left Sidebar */}
          <Grid item xs={12} md={4}>
            <Paper sx={{ p: 3, background: 'rgba(26, 26, 26, 0.8)', backdropFilter: 'blur(10px)' }}>
              <Box sx={{ textAlign: 'center', mb: 3 }}>
                <Avatar
                  sx={{ 
                    width: 120, 
                    height: 120, 
                    mx: 'auto', 
                    mb: 2,
                    background: 'linear-gradient(45deg, #00ff88 30%, #00cc66 90%)',
                    fontSize: '2.5rem'
                  }}
                >
                  {tasker.name.split(' ').map(n => n[0]).join('')}
                </Avatar>
                
                <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'center', mb: 1 }}>
                  <Typography variant="h5" sx={{ color: '#00ff88', mr: 1 }}>
                    {tasker.name}
                  </Typography>
                  {tasker.verified && (
                    <VerifiedUser sx={{ color: '#00ff88', fontSize: 20 }} />
                  )}
                </Box>

                <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'center', mb: 1 }}>
                  <Rating value={tasker.rating} readOnly precision={0.1} />
                  <Typography variant="body2" sx={{ color: '#ccc', ml: 1 }}>
                    {tasker.rating} ({tasker.completedTasks} tasks)
                  </Typography>
                </Box>

                <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'center', mb: 2 }}>
                  <LocationOn sx={{ color: '#888', fontSize: 16, mr: 1 }} />
                  <Typography variant="body2" sx={{ color: '#888' }}>
                    {tasker.location}
                  </Typography>
                </Box>

                <Box sx={{ display: 'flex', gap: 1, justifyContent: 'center', mb: 3 }}>
                  <Button
                    variant="contained"
                    onClick={handleHire}
                    sx={{
                      background: 'linear-gradient(45deg, #00ff88 30%, #00cc66 90%)',
                      flex: 1
                    }}
                  >
                    Hire {tasker.name.split(' ')[0]}
                  </Button>
                  <Button
                    variant="outlined"
                    onClick={handleMessage}
                    sx={{
                      color: '#00ff88',
                      borderColor: '#00ff88',
                      minWidth: 'auto'
                    }}
                  >
                    <Chat />
                  </Button>
                </Box>
              </Box>

              {/* Stats */}
              <Box sx={{ mb: 3 }}>
                <Typography variant="h6" sx={{ color: '#fff', mb: 2 }}>
                  Performance Stats
                </Typography>
                <Grid container spacing={1}>
                  <Grid item xs={6}>
                    <Typography variant="body2" sx={{ color: '#888' }}>Response Rate</Typography>
                    <Typography variant="h6" sx={{ color: '#00ff88' }}>{tasker.responseRate}%</Typography>
                  </Grid>
                  <Grid item xs={6}>
                    <Typography variant="body2" sx={{ color: '#888' }}>Response Time</Typography>
                    <Typography variant="h6" sx={{ color: '#00ff88' }}>{tasker.responseTime}</Typography>
                  </Grid>
                  <Grid item xs={6}>
                    <Typography variant="body2" sx={{ color: '#888' }}>Tasks Completed</Typography>
                    <Typography variant="h6" sx={{ color: '#00ff88' }}>{tasker.completedTasks}</Typography>
                  </Grid>
                  <Grid item xs={6}>
                    <Typography variant="body2" sx={{ color: '#888' }}>Member Since</Typography>
                    <Typography variant="h6" sx={{ color: '#00ff88' }}>{tasker.memberSince}</Typography>
                  </Grid>
                </Grid>
              </Box>

              {/* Skills */}
              <Box sx={{ mb: 3 }}>
                <Typography variant="h6" sx={{ color: '#fff', mb: 2 }}>
                  Skills & Expertise
                </Typography>
                <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1 }}>
                  {tasker.skills.map((skill, index) => (
                    <Chip
                      key={index}
                      label={skill}
                      size="small"
                      sx={{
                        background: 'rgba(0, 255, 136, 0.1)',
                        color: '#00ff88',
                        border: '1px solid #00ff88'
                      }}
                    />
                  ))}
                </Box>
              </Box>

              {/* Certifications */}
              <Box>
                <Typography variant="h6" sx={{ color: '#fff', mb: 2 }}>
                  Certifications
                </Typography>
                <List dense>
                  {tasker.certifications.map((cert, index) => (
                    <ListItem key={index} sx={{ px: 0 }}>
                      <ListItemIcon sx={{ minWidth: 32 }}>
                        <VerifiedUser sx={{ color: '#00ff88', fontSize: 16 }} />
                      </ListItemIcon>
                      <ListItemText 
                        primary={cert} 
                        primaryTypographyProps={{ fontSize: '0.875rem', color: '#ccc' }}
                      />
                    </ListItem>
                  ))}
                </List>
              </Box>
            </Paper>
          </Grid>

          {/* Main Content */}
          <Grid item xs={12} md={8}>
            <Paper sx={{ p: 3, background: 'rgba(26, 26, 26, 0.8)', backdropFilter: 'blur(10px)' }}>
              <Tabs 
                value={activeTab} 
                onChange={(e, newValue) => setActiveTab(newValue)}
                sx={{ borderBottom: 1, borderColor: 'divider', mb: 3 }}
              >
                <Tab label="About" />
                <Tab label="Services & Pricing" />
                <Tab label="Reviews" />
                <Tab label="Availability" />
              </Tabs>

              {activeTab === 0 && (
                <Box>
                  <Typography variant="h5" sx={{ color: '#00ff88', mb: 2 }}>
                    About {tasker.name}
                  </Typography>
                  <Typography variant="body1" sx={{ color: '#ccc', mb: 3, lineHeight: 1.6 }}>
                    {tasker.about}
                  </Typography>

                  <Typography variant="h6" sx={{ color: '#fff', mb: 2 }}>
                    Specialties
                  </Typography>
                  <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1, mb: 3 }}>
                    {tasker.specialties.map((specialty, index) => (
                      <Chip
                        key={index}
                        label={specialty}
                        variant="outlined"
                        sx={{ color: '#8a2be2', borderColor: '#8a2be2' }}
                      />
                    ))}
                  </Box>

                  <Box sx={{ display: 'flex', gap: 2, flexWrap: 'wrap' }}>
                    <Card sx={{ background: 'rgba(0, 255, 136, 0.1)', border: '1px solid #00ff88', flex: 1, minWidth: 200 }}>
                      <CardContent sx={{ textAlign: 'center' }}>
                        <Security sx={{ color: '#00ff88', mb: 1 }} />
                        <Typography variant="body2" sx={{ color: '#00ff88' }}>
                          Verified & Background Checked
                        </Typography>
                      </CardContent>
                    </Card>
                    <Card sx={{ background: 'rgba(0, 255, 136, 0.1)', border: '1px solid #00ff88', flex: 1, minWidth: 200 }}>
                      <CardContent sx={{ textAlign: 'center' }}>
                        <Payment sx={{ color: '#00ff88', mb: 1 }} />
                        <Typography variant="body2" sx={{ color: '#00ff88' }}>
                          Secure Payment Protection
                        </Typography>
                      </CardContent>
                    </Card>
                    <Card sx={{ background: 'rgba(0, 255, 136, 0.1)', border: '1px solid #00ff88', flex: 1, minWidth: 200 }}>
                      <CardContent sx={{ textAlign: 'center' }}>
                        <ThumbUp sx={{ color: '#00ff88', mb: 1 }} />
                        <Typography variant="body2" sx={{ color: '#00ff88' }}>
                          Quality Guaranteed
                        </Typography>
                      </CardContent>
                    </Card>
                  </Box>
                </Box>
              )}

              {activeTab === 1 && (
                <Box>
                  <Typography variant="h5" sx={{ color: '#00ff88', mb: 3 }}>
                    Services & Pricing
                  </Typography>
                  <Grid container spacing={2}>
                    {tasker.services.map((service, index) => (
                      <Grid item xs={12} md={6} key={index}>
                        <Card sx={{ background: 'rgba(255, 255, 255, 0.05)', border: '1px solid #333' }}>
                          <CardContent>
                            <Typography variant="h6" sx={{ color: '#00ff88', mb: 1 }}>
                              {service.name}
                            </Typography>
                            <Typography variant="body2" sx={{ color: '#ccc', mb: 1 }}>
                              {service.description}
                            </Typography>
                            <Typography variant="h6" sx={{ color: '#fff' }}>
                              {service.price}
                            </Typography>
                          </CardContent>
                        </Card>
                      </Grid>
                    ))}
                  </Grid>
                </Box>
              )}

              {activeTab === 2 && (
                <Box>
                  <Typography variant="h5" sx={{ color: '#00ff88', mb: 3 }}>
                    Client Reviews
                  </Typography>
                  <List>
                    {tasker.reviews.map((review, index) => (
                      <Box key={index}>
                        <ListItem alignItems="flex-start">
                          <ListItemIcon sx={{ minWidth: 48 }}>
                            <Avatar sx={{ bgcolor: '#00ff88', width: 32, height: 32 }}>
                              {review.user[0]}
                            </Avatar>
                          </ListItemIcon>
                          <ListItemText
                            primary={
                              <Box sx={{ display: 'flex', alignItems: 'center', mb: 1 }}>
                                <Typography variant="subtitle1" sx={{ color: '#fff', mr: 2 }}>
                                  {review.user}
                                </Typography>
                                <Rating value={review.rating} readOnly size="small" />
                              </Box>
                            }
                            secondary={
                              <>
                                <Typography variant="body2" sx={{ color: '#ccc', mb: 1 }}>
                                  {review.comment}
                                </Typography>
                                <Typography variant="caption" sx={{ color: '#888' }}>
                                  {review.date}
                                </Typography>
                              </>
                            }
                          />
                        </ListItem>
                        {index < tasker.reviews.length - 1 && <Divider variant="inset" component="li" />}
                      </Box>
                    ))}
                  </List>
                </Box>
              )}

              {activeTab === 3 && (
                <Box>
                  <Typography variant="h5" sx={{ color: '#00ff88', mb: 3 }}>
                    Availability
                  </Typography>
                  <List>
                    {tasker.availability.map((slot, index) => (
                      <ListItem key={index}>
                        <ListItemIcon>
                          <CalendarToday sx={{ color: '#00ff88' }} />
                        </ListItemIcon>
                        <ListItemText 
                          primary={slot} 
                          primaryTypographyProps={{ color: '#ccc' }}
                        />
                      </ListItem>
                    ))}
                  </List>
                </Box>
              )}
            </Paper>
          </Grid>
        </Grid>
      </Container>
    </Box>
  );
};

export default TaskerProfile;
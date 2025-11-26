import React, { useState } from 'react';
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
  Stepper,
  Step,
  StepLabel,
  List,
  ListItem,
  ListItemIcon,
  ListItemText,
  Chip,
  Alert,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions
} from '@mui/material';
import { 
  ArrowBack, 
  VerifiedUser, 
  Security, 
  Payment, 
  Star, 
  HowToReg,
  Fingerprint,
  AssignmentInd,
  CreditCard,
  Shield,
  ThumbUp
} from '@mui/icons-material';
import { useAuth } from '../contexts/AuthContext';
import { useNavigate } from 'react-router-dom';

const TrustSystem = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [verificationDialog, setVerificationDialog] = useState(false);
  const [currentStep, setCurrentStep] = useState(0);

  const verificationSteps = [
    {
      label: 'Basic Profile',
      description: 'Complete your profile with photo and bio',
      icon: <AssignmentInd />,
      status: 'completed'
    },
    {
      label: 'ID Verification',
      description: 'Upload government-issued ID for verification',
      icon: <Fingerprint />,
      status: 'pending'
    },
    {
      label: 'Background Check',
      description: 'Quick background verification process',
      icon: <Security />,
      status: 'pending'
    },
    {
      label: 'Skills Assessment',
      description: 'Demonstrate your expertise in your field',
      icon: <HowToReg />,
      status: 'pending'
    },
    {
      label: 'Verified Pro',
      description: 'Get your verified badge and start earning',
      icon: <VerifiedUser />,
      status: 'pending'
    }
  ];

  const trustFeatures = [
    {
      icon: <VerifiedUser sx={{ fontSize: 40 }} />,
      title: 'Verified Taskers',
      description: 'Every Tasker undergoes rigorous background checks and ID verification',
      details: ['Government ID verification', 'Background screening', 'Skill validation', 'Continuous monitoring']
    },
    {
      icon: <Shield sx={{ fontSize: 40 }} />,
      title: 'Secure Payments',
      description: 'Your money is protected until you confirm satisfactory task completion',
      details: ['Escrow payment protection', 'Secure transactions', 'Money-back guarantee', 'Dispute resolution']
    },
    {
      icon: <Star sx={{ fontSize: 40 }} />,
      title: 'Community Ratings',
      description: 'Two-way rating system ensures quality and accountability for everyone',
      details: ['Detailed reviews', 'Performance metrics', 'Response time tracking', 'Quality assurance']
    },
    {
      icon: <ThumbUp sx={{ fontSize: 40 }} />,
      title: 'Quality Guarantee',
      description: 'We stand behind the work done through our platform',
      details: ['Work quality guarantee', 'Re-do protection', 'Customer support', 'Satisfaction commitment']
    }
  ];

  const safetyMeasures = [
    {
      phase: 'Before Hiring',
      measures: [
        'Verify Tasker ratings and reviews',
        'Check completion rate and response time',
        'Review certifications and skills',
        'Read previous client feedback'
      ]
    },
    {
      phase: 'During Service',
      measures: [
        'Secure in-app messaging',
        'Progress photo updates',
        'Real-time communication',
        'Payment held in escrow'
      ]
    },
    {
      phase: 'After Completion',
      measures: [
        'Review and rate your experience',
        'Payment released upon approval',
        'Dispute resolution available',
        '24/7 customer support'
      ]
    }
  ];

  const handleBecomeVerified = () => {
    setVerificationDialog(true);
  };

  const handleVerificationNext = () => {
    if (currentStep < verificationSteps.length - 1) {
      setCurrentStep(currentStep + 1);
    } else {
      setVerificationDialog(false);
      setCurrentStep(0);
    }
  };

  return (
    <Box sx={{ flexGrow: 1, minHeight: '100vh', background: 'linear-gradient(135deg, #0a0a0a 0%, #1a1a2e 50%, #16213e 100%)' }}>
      <AppBar position="static" sx={{ background: 'transparent', boxShadow: 'none', borderBottom: '1px solid #333' }}>
        <Toolbar>
          <IconButton onClick={() => navigate('/marketplace')} sx={{ color: '#00ff88', mr: 2 }}>
            <ArrowBack />
          </IconButton>
          <Typography variant="h6" component="div" sx={{ flexGrow: 1, color: '#00ff88' }}>
            Trust & Safety
          </Typography>
        </Toolbar>
      </AppBar>

      <Container sx={{ mt: 4, mb: 4 }}>
        {/* Hero Section */}
        <Paper sx={{ 
          p: 4, 
          mb: 6, 
          background: 'linear-gradient(145deg, #1a1a1a 0%, #2a2a2a 100%)',
          textAlign: 'center',
          border: '2px solid #00ff88'
        }}>
          <VerifiedUser sx={{ fontSize: 64, color: '#00ff88', mb: 2 }} />
          <Typography variant="h3" sx={{ color: '#00ff88', mb: 2, fontWeight: 'bold' }}>
            Building Trust in Every Task
          </Typography>
          <Typography variant="h6" sx={{ color: '#ccc', mb: 3 }}>
            Our comprehensive trust system ensures safety, quality, and reliability for both clients and Taskers
          </Typography>
          <Button
            variant="contained"
            size="large"
            onClick={handleBecomeVerified}
            sx={{
              background: 'linear-gradient(45deg, #00ff88 30%, #00cc66 90%)',
              fontSize: '1.2rem',
              px: 4
            }}
          >
            Become a Verified Tasker
          </Button>
        </Paper>

        {/* Trust Features */}
        <Typography variant="h3" sx={{ color: '#fff', mb: 4, textAlign: 'center' }}>
          How We Protect You
        </Typography>
        <Grid container spacing={4} sx={{ mb: 6 }}>
          {trustFeatures.map((feature, index) => (
            <Grid item xs={12} md={6} key={index}>
              <Card sx={{ 
                background: 'linear-gradient(145deg, #1a1a1a 0%, #2a2a2a 100%)',
                border: '1px solid #333',
                height: '100%',
                transition: 'all 0.3s ease',
                '&:hover': {
                  transform: 'translateY(-4px)',
                  boxShadow: '0 8px 25px rgba(0, 255, 136, 0.2)'
                }
              }}>
                <CardContent sx={{ p: 3 }}>
                  <Box sx={{ color: '#00ff88', mb: 2 }}>
                    {feature.icon}
                  </Box>
                  <Typography variant="h5" sx={{ color: '#00ff88', mb: 2 }}>
                    {feature.title}
                  </Typography>
                  <Typography variant="body1" sx={{ color: '#ccc', mb: 3 }}>
                    {feature.description}
                  </Typography>
                  <List dense>
                    {feature.details.map((detail, detailIndex) => (
                      <ListItem key={detailIndex} sx={{ px: 0 }}>
                        <ListItemIcon sx={{ minWidth: 32 }}>
                          <VerifiedUser sx={{ color: '#00ff88', fontSize: 16 }} />
                        </ListItemIcon>
                        <ListItemText 
                          primary={detail} 
                          primaryTypographyProps={{ color: '#ccc', fontSize: '0.9rem' }}
                        />
                      </ListItem>
                    ))}
                  </List>
                </CardContent>
              </Card>
            </Grid>
          ))}
        </Grid>

        {/* Safety Measures */}
        <Typography variant="h3" sx={{ color: '#fff', mb: 4, textAlign: 'center' }}>
          Safety at Every Step
        </Typography>
        <Grid container spacing={4} sx={{ mb: 6 }}>
          {safetyMeasures.map((phase, index) => (
            <Grid item xs={12} md={4} key={index}>
              <Card sx={{ 
                background: 'linear-gradient(145deg, #1a1a1a 0%, #2a2a2a 100%)',
                border: '1px solid #333',
                height: '100%'
              }}>
                <CardContent sx={{ p: 3 }}>
                  <Typography variant="h5" sx={{ color: '#00ff88', mb: 3, textAlign: 'center' }}>
                    {phase.phase}
                  </Typography>
                  <List>
                    {phase.measures.map((measure, measureIndex) => (
                      <ListItem key={measureIndex}>
                        <ListItemIcon sx={{ minWidth: 40 }}>
                          <Shield sx={{ color: '#00ff88' }} />
                        </ListItemIcon>
                        <ListItemText 
                          primary={measure} 
                          primaryTypographyProps={{ color: '#ccc' }}
                        />
                      </ListItem>
                    ))}
                  </List>
                </CardContent>
              </Card>
            </Grid>
          ))}
        </Grid>

        {/* Community Impact */}
        <Paper sx={{ 
          p: 4, 
          background: 'linear-gradient(145deg, #1a1a1a 0%, #2a2a2a 100%)',
          border: '1px solid #333'
        }}>
          <Typography variant="h3" sx={{ color: '#00ff88', mb: 3, textAlign: 'center' }}>
            Building Zambia's Service Economy
          </Typography>
          <Grid container spacing={4}>
            <Grid item xs={12} md={3} sx={{ textAlign: 'center' }}>
              <Typography variant="h2" sx={{ color: '#00ff88', mb: 1 }}>
                500+
              </Typography>
              <Typography variant="h6" sx={{ color: '#fff', mb: 1 }}>
                Verified Taskers
              </Typography>
              <Typography variant="body2" sx={{ color: '#ccc' }}>
                Creating employment opportunities across Zambia
              </Typography>
            </Grid>
            <Grid item xs={12} md={3} sx={{ textAlign: 'center' }}>
              <Typography variant="h2" sx={{ color: '#00ff88', mb: 1 }}>
                2,000+
              </Typography>
              <Typography variant="h6" sx={{ color: '#fff', mb: 1 }}>
                Tasks Completed
              </Typography>
              <Typography variant="body2" sx={{ color: '#ccc' }}>
                Building trust through successful service delivery
              </Typography>
            </Grid>
            <Grid item xs={12} md={3} sx={{ textAlign: 'center' }}>
              <Typography variant="h2" sx={{ color: '#00ff88', mb: 1 }}>
                98%
              </Typography>
              <Typography variant="h6" sx={{ color: '#fff', mb: 1 }}>
                Satisfaction Rate
              </Typography>
              <Typography variant="body2" sx={{ color: '#ccc' }}>
                Quality service guaranteed by our verification system
              </Typography>
            </Grid>
            <Grid item xs={12} md={3} sx={{ textAlign: 'center' }}>
              <Typography variant="h2" sx={{ color: '#00ff88', mb: 1 }}>
                24/7
              </Typography>
              <Typography variant="h6" sx={{ color: '#fff', mb: 1 }}>
                Support
              </Typography>
              <Typography variant="body2" sx={{ color: '#ccc' }}>
                Always here to help with any issues or concerns
              </Typography>
            </Grid>
          </Grid>
        </Paper>

        {/* Call to Action */}
        <Box sx={{ textAlign: 'center', mt: 6 }}>
          <Typography variant="h4" sx={{ color: '#fff', mb: 2 }}>
            Ready to Join Our Trusted Community?
          </Typography>
          <Button
            variant="contained"
            size="large"
            onClick={handleBecomeVerified}
            sx={{
              background: 'linear-gradient(45deg, #00ff88 30%, #00cc66 90%)',
              fontSize: '1.2rem',
              px: 4,
              mr: 2
            }}
          >
            Become a Verified Tasker
          </Button>
          <Button
            variant="outlined"
            size="large"
            onClick={() => navigate('/post-task')}
            sx={{
              color: '#00ff88',
              borderColor: '#00ff88',
              fontSize: '1.2rem',
              px: 4
            }}
          >
            Post a Task
          </Button>
        </Box>
      </Container>

      {/* Verification Process Dialog */}
      <Dialog 
        open={verificationDialog} 
        onClose={() => setVerificationDialog(false)}
        maxWidth="md"
        fullWidth
      >
        <DialogTitle sx={{ 
          background: 'linear-gradient(145deg, #1a1a1a 0%, #2a2a2a 100%)',
          color: '#00ff88',
          borderBottom: '1px solid #333'
        }}>
          Become a Verified Tasker
        </DialogTitle>
        <DialogContent sx={{ 
          background: 'linear-gradient(145deg, #1a1a1a 0%, #2a2a2a 100%)',
          p: 4
        }}>
          <Stepper activeStep={currentStep} orientation="vertical">
            {verificationSteps.map((step, index) => (
              <Step key={step.label}>
                <StepLabel
                  icon={
                    <Box sx={{ 
                      color: index <= currentStep ? '#00ff88' : '#666',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center'
                    }}>
                      {step.icon}
                    </Box>
                  }
                >
                  <Typography variant="h6" sx={{ color: index <= currentStep ? '#00ff88' : '#ccc' }}>
                    {step.label}
                  </Typography>
                  <Typography variant="body2" sx={{ color: '#888' }}>
                    {step.description}
                  </Typography>
                  {index <= currentStep && (
                    <Chip 
                      label={step.status} 
                      size="small"
                      sx={{ 
                        mt: 1,
                        background: step.status === 'completed' ? '#00ff88' : '#666',
                        color: step.status === 'completed' ? '#000' : '#fff'
                      }}
                    />
                  )}
                </StepLabel>
              </Step>
            ))}
          </Stepper>

          {currentStep === 1 && (
            <Alert severity="info" sx={{ mt: 2 }}>
              ID verification helps build trust with clients and is required for higher-paying tasks.
            </Alert>
          )}

          {currentStep === 2 && (
            <Alert severity="info" sx={{ mt: 2 }}>
              Background checks are processed securely and help ensure community safety.
            </Alert>
          )}

          {currentStep === 3 && (
            <Alert severity="info" sx={{ mt: 2 }}>
              Skills assessment ensures you're matched with tasks that fit your expertise.
            </Alert>
          )}
        </DialogContent>
        <DialogActions sx={{ 
          background: 'linear-gradient(145deg, #1a1a1a 0%, #2a2a2a 100%)',
          borderTop: '1px solid #333'
        }}>
          <Button onClick={() => setVerificationDialog(false)} sx={{ color: '#fff' }}>
            Cancel
          </Button>
          <Button 
            onClick={handleVerificationNext}
            variant="contained"
            sx={{
              background: 'linear-gradient(45deg, #00ff88 30%, #00cc66 90%)'
            }}
          >
            {currentStep === verificationSteps.length - 1 ? 'Complete' : 'Next Step'}
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
};

export default TrustSystem;
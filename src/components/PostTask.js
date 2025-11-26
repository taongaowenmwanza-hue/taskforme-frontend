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
  TextField,
  MenuItem,
  Grid,
  Card,
  CardContent,
  Stepper,
  Step,
  StepLabel,
  Alert,
  FormControl,
  InputLabel,
  Select,
  Chip
} from '@mui/material';
import { ArrowBack, AttachMoney, LocationOn, Schedule } from '@mui/icons-material';
import { useAuth } from '../contexts/AuthContext';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';

const PostTask = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [activeStep, setActiveStep] = useState(0);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [services, setServices] = useState([]);
  const [categories, setCategories] = useState([]);

  const [taskData, setTaskData] = useState({
    // Step 1: Basic Info
    category: '',
    service_id: '',
    title: '',
    description: '',
    
    // Step 2: Details
    budget: '',
    location: '',
    urgency: 'medium',
    duration: '',
    
    // Step 3: Contact
    contactPreference: 'in_app',
    specialInstructions: ''
  });

  const urgencyOptions = [
    { value: 'low', label: 'Flexible (Within 1 week)', priceMultiplier: 1 },
    { value: 'medium', label: 'Soon (Within 3 days)', priceMultiplier: 1.2 },
    { value: 'high', label: 'Urgent (Within 24 hours)', priceMultiplier: 1.5 },
    { value: 'emergency', label: 'Emergency (ASAP)', priceMultiplier: 2 }
  ];

  const steps = ['Service Type', 'Task Details', 'Review & Post'];

  // Fetch services from backend
  useEffect(() => {
    fetchServices();
  }, []);

  const fetchServices = async () => {
    try {
      const response = await axios.get('http://localhost:5000/api/services');
      setServices(response.data);
      
      // Extract unique categories
      const uniqueCategories = [...new Set(response.data.map(service => service.category))];
      setCategories(uniqueCategories);
    } catch (error) {
      console.error('Error fetching services:', error);
      // Fallback to default categories if API fails
      setCategories(['delivery', 'cleaning', 'repairs', 'assembly', 'moving', 'tech', 'creative', 'other']);
    }
  };

  const getServicesByCategory = (category) => {
    return services.filter(service => service.category === category);
  };

  const getCategoryDisplayName = (category) => {
    const categoryNames = {
      'delivery': '🚗 Delivery & Errands',
      'shopping': '🛒 Shopping Assistance', 
      'cleaning': '🧹 Cleaning Services',
      'repairs': '🔧 Repairs & Maintenance',
      'assembly': '🛠️ Assembly & Installation',
      'moving': '📦 Moving & Transportation',
      'tech': '💻 Tech Services',
      'creative': '🎨 Creative Services',
      'other': '❓ Other Services'
    };
    return categoryNames[category] || category;
  };

  const handleNext = () => {
    setActiveStep((prev) => prev + 1);
  };

  const handleBack = () => {
    setActiveStep((prev) => prev - 1);
  };

  const handleInputChange = (field, value) => {
    setTaskData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const calculateSuggestedBudget = () => {
    if (taskData.service_id) {
      const selectedService = services.find(service => service.id == taskData.service_id);
      if (selectedService) {
        const basePrice = selectedService.base_price || selectedService.min_price || 50;
        const urgencyMultiplier = urgencyOptions.find(u => u.value === taskData.urgency)?.priceMultiplier || 1;
        return Math.round(basePrice * urgencyMultiplier);
      }
    }
    return 100; // Default fallback
  };

  const handleSubmitTask = async () => {
    try {
      setLoading(true);
      setError('');

      const selectedService = services.find(service => service.id == taskData.service_id);

      const finalTaskData = {
        title: taskData.title || selectedService?.name || 'Custom Task',
        description: taskData.description || selectedService?.description || '',
        category: taskData.category,
        service_id: taskData.service_id,
        budget: parseFloat(taskData.budget) || calculateSuggestedBudget(),
        location: taskData.location,
        dueDate: new Date(Date.now() + 24 * 60 * 60 * 1000).toISOString(), // 24 hours from now
        specialInstructions: taskData.specialInstructions,
        urgency: taskData.urgency
      };

      await axios.post('http://localhost:5000/api/tasks', finalTaskData);
      
      navigate('/marketplace', { 
        state: { message: 'Task posted successfully! Taskers will contact you soon.' } 
      });
    } catch (error) {
      setError('Failed to post task. Please try again.');
      console.error('Error posting task:', error);
    }
    setLoading(false);
  };

  const getStepContent = (step) => {
    switch (step) {
      case 0:
        return (
          <Box>
            <Typography variant="h6" sx={{ color: '#00ff88', mb: 3 }}>
              What service do you need?
            </Typography>
            
            {/* Category Selection */}
            <FormControl fullWidth sx={{ mb: 3 }}>
              <InputLabel sx={{ color: '#ccc' }}>Service Category</InputLabel>
              <Select
                value={taskData.category}
                onChange={(e) => {
                  handleInputChange('category', e.target.value);
                  handleInputChange('service_id', ''); // Reset service when category changes
                }}
                label="Service Category"
                sx={{
                  color: '#fff',
                  '& .MuiOutlinedInput-notchedOutline': { borderColor: '#444' },
                  '&:hover .MuiOutlinedInput-notchedOutline': { borderColor: '#00ff88' }
                }}
              >
                {categories.map((category) => (
                  <MenuItem key={category} value={category}>
                    {getCategoryDisplayName(category)}
                  </MenuItem>
                ))}
              </Select>
            </FormControl>

            {/* Service Selection */}
            {taskData.category && (
              <FormControl fullWidth sx={{ mb: 3 }}>
                <InputLabel sx={{ color: '#ccc' }}>Specific Service</InputLabel>
                <Select
                  value={taskData.service_id}
                  onChange={(e) => {
                    handleInputChange('service_id', e.target.value);
                    const selectedService = services.find(s => s.id == e.target.value);
                    if (selectedService && !taskData.title) {
                      handleInputChange('title', selectedService.name);
                    }
                    if (selectedService && !taskData.description) {
                      handleInputChange('description', selectedService.description);
                    }
                  }}
                  label="Specific Service"
                  sx={{
                    color: '#fff',
                    '& .MuiOutlinedInput-notchedOutline': { borderColor: '#444' }
                  }}
                >
                  {getServicesByCategory(taskData.category).map((service) => (
                    <MenuItem key={service.id} value={service.id}>
                      <Box>
                        <Typography>{service.name}</Typography>
                        <Typography variant="caption" sx={{ color: '#888' }}>
                          ZMW {service.min_price} - {service.max_price}
                        </Typography>
                      </Box>
                    </MenuItem>
                  ))}
                </Select>
              </FormControl>
            )}

            {/* Popular Services Quick Select */}
            {taskData.category && (
              <Box sx={{ mb: 3 }}>
                <Typography variant="body2" sx={{ color: '#ccc', mb: 2 }}>
                  Popular services in {getCategoryDisplayName(taskData.category)}:
                </Typography>
                <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1 }}>
                  {getServicesByCategory(taskData.category).slice(0, 6).map((service) => (
                    <Chip
                      key={service.id}
                      label={service.name}
                      onClick={() => {
                        handleInputChange('service_id', service.id);
                        handleInputChange('title', service.name);
                        handleInputChange('description', service.description);
                      }}
                      variant={taskData.service_id == service.id ? 'filled' : 'outlined'}
                      sx={{
                        background: taskData.service_id == service.id ? '#00ff88' : 'transparent',
                        color: taskData.service_id == service.id ? '#000' : '#00ff88',
                        borderColor: '#00ff88',
                        '&:hover': {
                          background: '#00ff88',
                          color: '#000'
                        }
                      }}
                    />
                  ))}
                </Box>
              </Box>
            )}

            {/* Custom Task Title */}
            <TextField
              fullWidth
              label="Task Title"
              value={taskData.title}
              onChange={(e) => handleInputChange('title', e.target.value)}
              sx={{ mb: 3 }}
              placeholder="Describe what you need in a few words"
            />

            {/* Custom Description */}
            <TextField
              fullWidth
              multiline
              rows={4}
              label="Detailed Description"
              placeholder="Describe exactly what you need done. Include any specific requirements, materials needed, or special instructions..."
              value={taskData.description}
              onChange={(e) => handleInputChange('description', e.target.value)}
            />
          </Box>
        );

      case 1:
        return (
          <Box>
            <Typography variant="h6" sx={{ color: '#00ff88', mb: 3 }}>
              Task Details & Budget
            </Typography>

            <Grid container spacing={3}>
              <Grid item xs={12} md={6}>
                <TextField
                  fullWidth
                  type="number"
                  label="Your Budget (ZMW)"
                  value={taskData.budget}
                  onChange={(e) => handleInputChange('budget', e.target.value)}
                  InputProps={{
                    startAdornment: <AttachMoney sx={{ color: '#00ff88', mr: 1 }} />
                  }}
                  sx={{ mb: 3 }}
                />

                {taskData.service_id && (
                  <Card sx={{ background: 'rgba(0, 255, 136, 0.1)', border: '1px solid #00ff88', mb: 3 }}>
                    <CardContent>
                      <Typography variant="body2" sx={{ color: '#00ff88', mb: 1 }}>
                        💡 Suggested Budget: ZMW {calculateSuggestedBudget()}
                      </Typography>
                      <Typography variant="caption" sx={{ color: '#ccc' }}>
                        Based on service type and urgency
                      </Typography>
                    </CardContent>
                  </Card>
                )}
              </Grid>

              <Grid item xs={12} md={6}>
                <FormControl fullWidth sx={{ mb: 3 }}>
                  <InputLabel sx={{ color: '#ccc' }}>Urgency Level</InputLabel>
                  <Select
                    value={taskData.urgency}
                    onChange={(e) => handleInputChange('urgency', e.target.value)}
                    label="Urgency Level"
                    sx={{
                      color: '#fff',
                      '& .MuiOutlinedInput-notchedOutline': { borderColor: '#444' }
                    }}
                  >
                    {urgencyOptions.map((option) => (
                      <MenuItem key={option.value} value={option.value}>
                        {option.label}
                      </MenuItem>
                    ))}
                  </Select>
                </FormControl>
              </Grid>
            </Grid>

            <TextField
              fullWidth
              label="Location"
              placeholder="Where does this task need to be done?"
              value={taskData.location}
              onChange={(e) => handleInputChange('location', e.target.value)}
              InputProps={{
                startAdornment: <LocationOn sx={{ color: '#00ff88', mr: 1 }} />
              }}
              sx={{ mb: 3 }}
            />

            <TextField
              fullWidth
              label="Estimated Duration"
              placeholder="How long do you think this will take? (e.g., 2 hours, 1 day)"
              value={taskData.duration}
              onChange={(e) => handleInputChange('duration', e.target.value)}
              InputProps={{
                startAdornment: <Schedule sx={{ color: '#00ff88', mr: 1 }} />
              }}
            />
          </Box>
        );

      case 2:
        const selectedService = services.find(service => service.id == taskData.service_id);
        
        return (
          <Box>
            <Typography variant="h6" sx={{ color: '#00ff88', mb: 3 }}>
              Review Your Task
            </Typography>

            <Card sx={{ background: 'rgba(26, 26, 26, 0.8)', mb: 3 }}>
              <CardContent>
                <Typography variant="h5" sx={{ color: '#00ff88', mb: 2 }}>
                  {taskData.title}
                </Typography>
                <Typography variant="body2" sx={{ color: '#ccc', mb: 2 }}>
                  {taskData.description}
                </Typography>
                
                <Grid container spacing={2}>
                  <Grid item xs={6}>
                    <Typography variant="caption" sx={{ color: '#888' }}>Category</Typography>
                    <Typography sx={{ color: '#fff' }}>
                      {getCategoryDisplayName(taskData.category)}
                    </Typography>
                  </Grid>
                  <Grid item xs={6}>
                    <Typography variant="caption" sx={{ color: '#888' }}>Service</Typography>
                    <Typography sx={{ color: '#fff' }}>
                      {selectedService?.name || 'Custom Service'}
                    </Typography>
                  </Grid>
                  <Grid item xs={6}>
                    <Typography variant="caption" sx={{ color: '#888' }}>Budget</Typography>
                    <Typography sx={{ color: '#00ff88', fontWeight: 'bold' }}>
                      ZMW {taskData.budget || calculateSuggestedBudget()}
                    </Typography>
                  </Grid>
                  <Grid item xs={6}>
                    <Typography variant="caption" sx={{ color: '#888' }}>Urgency</Typography>
                    <Typography sx={{ color: '#fff' }}>
                      {urgencyOptions.find(u => u.value === taskData.urgency)?.label}
                    </Typography>
                  </Grid>
                  <Grid item xs={12}>
                    <Typography variant="caption" sx={{ color: '#888' }}>Location</Typography>
                    <Typography sx={{ color: '#fff' }}>{taskData.location}</Typography>
                  </Grid>
                </Grid>
              </CardContent>
            </Card>

            <TextField
              fullWidth
              multiline
              rows={3}
              label="Special Instructions (Optional)"
              placeholder="Any additional information for the Tasker..."
              value={taskData.specialInstructions}
              onChange={(e) => handleInputChange('specialInstructions', e.target.value)}
              sx={{ mb: 3 }}
            />

            <Alert severity="info" sx={{ mb: 3 }}>
              Your payment will be held securely until you confirm the task is completed to your satisfaction.
            </Alert>
          </Box>
        );

      default:
        return 'Unknown step';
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
            Post a Task
          </Typography>
        </Toolbar>
      </AppBar>

      <Container sx={{ mt: 4, mb: 4 }}>
        <Paper sx={{ p: 4, background: 'rgba(26, 26, 26, 0.8)', backdropFilter: 'blur(10px)' }}>
          <Stepper activeStep={activeStep} sx={{ mb: 4 }}>
            {steps.map((label) => (
              <Step key={label}>
                <StepLabel sx={{ color: '#00ff88' }}>{label}</StepLabel>
              </Step>
            ))}
          </Stepper>

          {error && (
            <Alert severity="error" sx={{ mb: 3 }}>
              {error}
            </Alert>
          )}

          {getStepContent(activeStep)}

          <Box sx={{ display: 'flex', justifyContent: 'space-between', mt: 4 }}>
            <Button
              onClick={handleBack}
              disabled={activeStep === 0}
              sx={{ color: '#00ff88' }}
            >
              Back
            </Button>

            <Button
              variant="contained"
              onClick={activeStep === steps.length - 1 ? handleSubmitTask : handleNext}
              disabled={loading || !taskData.category}
              sx={{
                background: 'linear-gradient(45deg, #00ff88 30%, #00cc66 90%)',
                '&:hover': {
                  background: 'linear-gradient(45deg, #00cc66 30%, #009944 90%)',
                }
              }}
            >
              {loading ? 'Posting...' : activeStep === steps.length - 1 ? 'Post Task' : 'Next'}
            </Button>
          </Box>
        </Paper>
      </Container>
    </Box>
  );
};

export default PostTask;
import React, { useState, useEffect, useCallback } from 'react';
import {
  Container,
  Paper,
  Typography,
  Button,
  Box,
  AppBar,
  Toolbar,
  Grid,
  Card,
  CardContent,
  CardActions,
  Chip,
  IconButton,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  MenuItem,
  Snackbar,
  Alert,
  Tabs,
  Tab
} from '@mui/material';
import { Logout, Add, Message, Store, Handshake } from '@mui/icons-material';
import { useAuth } from '../contexts/AuthContext';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';

const Dashboard = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [tasks, setTasks] = useState([]);
  const [activeTab, setActiveTab] = useState(0);
  const [createDialogOpen, setCreateDialogOpen] = useState(false);
  const [snackbar, setSnackbar] = useState({ open: false, message: '', severity: 'success' });

  // New task form state
  const [newTask, setNewTask] = useState({
    title: '',
    description: '',
    category: '',
    budget: '',
    location: '',
    dueDate: ''
  });

  const categories = [
    'Delivery',
    'Shopping',
    'Cleaning',
    'Moving',
    'Repair',
    'Pet Care',
    'Other'
  ];

  const tabLabels = ['My Tasks', 'Available Tasks', 'Assigned Tasks'];

  const fetchTasks = useCallback(async () => {
    try {
      let endpoint = '';
      if (activeTab === 0) {
        endpoint = '/api/tasks/my-tasks';
      } else if (activeTab === 1) {
        endpoint = '/api/tasks/open';
      } else {
        endpoint = '/api/tasks/assigned';
      }

      const response = await axios.get(`http://localhost:5000${endpoint}`);
      setTasks(response.data);
    } catch (error) {
      console.error('Error fetching tasks:', error);
      showSnackbar('Error fetching tasks', 'error');
    }
  }, [activeTab]);

  useEffect(() => {
    fetchTasks();
  }, [fetchTasks]);

  const showSnackbar = (message, severity = 'success') => {
    setSnackbar({ open: true, message, severity });
  };

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const handleCreateTask = async () => {
    try {
      const taskData = {
        title: newTask.title,
        description: newTask.description,
        category: newTask.category,
        budget: parseFloat(newTask.budget),
        location: newTask.location,
        dueDate: new Date(newTask.dueDate).toISOString()
      };

      await axios.post('http://localhost:5000/api/tasks', taskData);

      setCreateDialogOpen(false);
      setNewTask({
        title: '',
        description: '',
        category: '',
        budget: '',
        location: '',
        dueDate: ''
      });

      fetchTasks();
      showSnackbar('Task created successfully!');
    } catch (error) {
      console.error('Error creating task:', error);
      showSnackbar('Error creating task', 'error');
    }
  };

  const handleTakeTask = async (taskId) => {
    try {
      await axios.patch(`http://localhost:5000/api/tasks/${taskId}/status`, {
        status: 'assigned'
      });
      fetchTasks();
      showSnackbar('Task assigned to you!');
    } catch (error) {
      console.error('Error taking task:', error);
      showSnackbar('Error taking task', 'error');
    }
  };

  const handleCompleteTask = async (taskId) => {
    try {
      await axios.patch(`http://localhost:5000/api/tasks/${taskId}/status`, {
        status: 'completed'
      });
      fetchTasks();
      showSnackbar('Task marked as completed!');
    } catch (error) {
      console.error('Error completing task:', error);
      showSnackbar('Error completing task', 'error');
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'open': return 'success';
      case 'assigned': return 'warning';
      case 'in_progress': return 'info';
      case 'completed': return 'default';
      default: return 'error';
    }
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString();
  };

  return (
    <Box sx={{ flexGrow: 1, minHeight: '100vh', background: 'linear-gradient(135deg, #0a0a0a 0%, #1a1a2e 50%, #16213e 100%)' }}>
      <AppBar position="static" sx={{ background: 'transparent', boxShadow: 'none', borderBottom: '1px solid #333' }}>
        <Toolbar>
          <Box sx={{ display: 'flex', alignItems: 'center', flexGrow: 1 }}>
            <Handshake 
              sx={{ 
                fontSize: 32, 
                color: '#00ff88', 
                mr: 1,
                transform: 'rotate(-10deg)'
              }} 
            />
            <Typography 
              variant="h4" 
              component="div" 
              sx={{ 
                color: '#00ff88', 
                fontWeight: 'bold',
                background: 'linear-gradient(45deg, #00ff88 30%, #00cc66 90%)',
                backgroundClip: 'text',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent'
              }}
            >
              TaskForMe
            </Typography>
          </Box>
          <Button
            startIcon={<Store />}
            onClick={() => navigate('/marketplace')}
            sx={{ color: '#00ff88', mr: 2 }}
          >
            Marketplace
          </Button>
          <Typography variant="h6" sx={{ mr: 2, color: '#fff' }}>
            Welcome, {user?.name}
          </Typography>
          <IconButton onClick={handleLogout} sx={{ color: '#ff4444' }}>
            <Logout />
          </IconButton>
        </Toolbar>
      </AppBar>

      <Container sx={{ mt: 4 }}>
        <Grid container spacing={3}>
          <Grid item xs={12}>
            <Paper sx={{ p: 3, background: 'rgba(26, 26, 26, 0.8)', backdropFilter: 'blur(10px)' }}>
              <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
                <Typography variant="h4" sx={{ color: '#fff' }}>
                  Tasks Dashboard
                </Typography>
                <Button
                  variant="contained"
                  startIcon={<Add />}
                  onClick={() => setCreateDialogOpen(true)}
                  sx={{
                    background: 'linear-gradient(45deg, #00ff88 30%, #00cc66 90%)',
                    '&:hover': {
                      background: 'linear-gradient(45deg, #00cc66 30%, #009944 90%)',
                    }
                  }}
                >
                  Create Task
                </Button>
              </Box>

              {/* Enhanced Tabs */}
              <Box sx={{ borderBottom: 1, borderColor: 'divider', mb: 3 }}>
                <Tabs value={activeTab} onChange={(e, newValue) => setActiveTab(newValue)}>
                  {tabLabels.map((label, index) => (
                    <Tab
                      key={index}
                      label={label}
                      sx={{
                        color: activeTab === index ? '#00ff88' : '#fff',
                        '&.Mui-selected': { color: '#00ff88' }
                      }}
                    />
                  ))}
                </Tabs>
              </Box>

              <Grid container spacing={3}>
                {tasks.map((task) => (
                  <Grid item xs={12} md={6} lg={4} key={task.id}>
                    <Card sx={{
                      background: 'linear-gradient(145deg, #1a1a1a 0%, #2a2a2a 100%)',
                      border: '1px solid #333',
                      transition: 'all 0.3s ease',
                      '&:hover': {
                        transform: 'translateY(-4px)',
                        boxShadow: '0 8px 25px rgba(0, 255, 136, 0.2)'
                      }
                    }}>
                      <CardContent>
                        <Typography variant="h6" component="h2" sx={{ color: '#00ff88', mb: 1 }}>
                          {task.title}
                        </Typography>
                        <Typography variant="body2" color="text.secondary" sx={{ mb: 2, color: '#ccc' }}>
                          {task.description}
                        </Typography>
                        <Box sx={{ mb: 2 }}>
                          <Chip
                            label={task.status}
                            color={getStatusColor(task.status)}
                            size="small"
                            sx={{ mr: 1 }}
                          />
                          <Chip
                            label={`$${task.budget}`}
                            variant="outlined"
                            size="small"
                            sx={{ color: '#00ff88', borderColor: '#00ff88', mr: 1 }}
                          />
                          <Chip
                            label={task.category}
                            variant="outlined"
                            size="small"
                            sx={{ color: '#8a2be2', borderColor: '#8a2be2' }}
                          />
                        </Box>
                        <Typography variant="caption" sx={{ color: '#888', display: 'block', mb: 1 }}>
                          📍 {task.location}
                        </Typography>
                        <Typography variant="caption" sx={{ color: '#888' }}>
          ⏰ Due: {formatDate(task.due_date)}
                        </Typography>
                        {task.client_name && (
                          <Typography variant="caption" sx={{ color: '#888', display: 'block', mt: 1 }}>
                            👤 Posted by: {task.client_name}
                          </Typography>
                        )}
                      </CardContent>
                      <CardActions>
                        <Button
                          size="small"
                          startIcon={<Message />}
                          onClick={() => navigate(`/task/${task.id}`)}
                          sx={{ color: '#00ff88' }}
                        >
                          Chat
                        </Button>
                        {activeTab === 1 && task.status === 'open' && (
                          <Button
                            size="small"
                            onClick={() => handleTakeTask(task.id)}
                            sx={{ color: '#00ff88' }}
                          >
                            Take Task
                          </Button>
                        )}
                        {activeTab === 2 && task.status === 'assigned' && (
                          <Button
                            size="small"
                            onClick={() => handleCompleteTask(task.id)}
                            sx={{ color: '#00ff88' }}
                          >
                            Complete
                          </Button>
                        )}
                      </CardActions>
                    </Card>
                  </Grid>
                ))}
              </Grid>

              {tasks.length === 0 && (
                <Typography variant="h6" sx={{ textAlign: 'center', color: '#666', mt: 4 }}>
                  {activeTab === 0
                    ? "You haven't created any tasks yet. Create your first task!"
                    : activeTab === 1
                    ? "No available tasks at the moment. Check back later!"
                    : "No assigned tasks at the moment."}
                </Typography>
              )}
            </Paper>
          </Grid>
        </Grid>
      </Container>

      {/* Create Task Dialog */}
      <Dialog
        open={createDialogOpen}
        onClose={() => setCreateDialogOpen(false)}
        maxWidth="md"
        fullWidth
      >
        <DialogTitle sx={{
          background: 'linear-gradient(145deg, #1a1a1a 0%, #2a2a2a 100%)',
          color: '#00ff88',
          borderBottom: '1px solid #333'
        }}>
          Create New Task
        </DialogTitle>
        <DialogContent sx={{
          background: 'linear-gradient(145deg, #1a1a1a 0%, #2a2a2a 100%)',
          padding: 3
        }}>
          <Grid container spacing={2}>
            <Grid item xs={12}>
              <TextField
                fullWidth
                label="Task Title"
                value={newTask.title}
                onChange={(e) => setNewTask({...newTask, title: e.target.value})}
                sx={{ mb: 2 }}
              />
            </Grid>
            <Grid item xs={12}>
              <TextField
                fullWidth
                multiline
                rows={3}
                label="Description"
                value={newTask.description}
                onChange={(e) => setNewTask({...newTask, description: e.target.value})}
                sx={{ mb: 2 }}
              />
            </Grid>
            <Grid item xs={12} sm={6}>
              <TextField
                fullWidth
                select
                label="Category"
                value={newTask.category}
                onChange={(e) => setNewTask({...newTask, category: e.target.value})}
                sx={{ mb: 2 }}
              >
                {categories.map((category) => (
                  <MenuItem key={category} value={category}>
                    {category}
                  </MenuItem>
                ))}
              </TextField>
            </Grid>
            <Grid item xs={12} sm={6}>
              <TextField
                fullWidth
                type="number"
                label="Budget ($)"
                value={newTask.budget}
                onChange={(e) => setNewTask({...newTask, budget: e.target.value})}
                sx={{ mb: 2 }}
              />
            </Grid>
            <Grid item xs={12} sm={6}>
              <TextField
                fullWidth
                label="Location"
                value={newTask.location}
                onChange={(e) => setNewTask({...newTask, location: e.target.value})}
                sx={{ mb: 2 }}
              />
            </Grid>
            <Grid item xs={12} sm={6}>
              <TextField
                fullWidth
                type="datetime-local"
                label="Due Date"
                InputLabelProps={{ shrink: true }}
                value={newTask.dueDate}
                onChange={(e) => setNewTask({...newTask, dueDate: e.target.value})}
                sx={{ mb: 2 }}
              />
            </Grid>
          </Grid>
        </DialogContent>
        <DialogActions sx={{
          background: 'linear-gradient(145deg, #1a1a1a 0%, #2a2a2a 100%)',
          borderTop: '1px solid #333'
        }}>
          <Button onClick={() => setCreateDialogOpen(false)} sx={{ color: '#fff' }}>
            Cancel
          </Button>
          <Button
            onClick={handleCreateTask}
            variant="contained"
            sx={{
              background: 'linear-gradient(45deg, #00ff88 30%, #00cc66 90%)',
              '&:hover': {
                background: 'linear-gradient(45deg, #00cc66 30%, #009944 90%)',
              }
            }}
          >
            Create Task
          </Button>
        </DialogActions>
      </Dialog>

      {/* Snackbar for notifications */}
      <Snackbar
        open={snackbar.open}
        autoHideDuration={4000}
        onClose={() => setSnackbar({...snackbar, open: false})}
      >
        <Alert
          severity={snackbar.severity}
          onClose={() => setSnackbar({...snackbar, open: false})}
        >
          {snackbar.message}
        </Alert>
      </Snackbar>
    </Box>
  );
};

export default Dashboard;
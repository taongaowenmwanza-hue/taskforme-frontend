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
  List,
  ListItem,
  ListItemText,
  ListItemAvatar,
  Avatar,
  Chip,
  Grid
} from '@mui/material';
import { ArrowBack, Send, Person } from '@mui/icons-material';
import { useAuth } from '../contexts/AuthContext';
import { useNavigate, useParams } from 'react-router-dom';
import axios from 'axios';
import io from 'socket.io-client';

const socket = io('http://localhost:5000');

const TaskDetail = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const { id } = useParams();
  const [task, setTask] = useState(null);
  const [messages, setMessages] = useState([]);
  const [newMessage, setNewMessage] = useState('');

  useEffect(() => {
    fetchTask();
    fetchMessages();
    socket.emit('join_task', id);
    
    socket.on('receive_message', (message) => {
      setMessages(prev => [...prev, message]);
    });

    return () => {
      socket.off('receive_message');
    };
  }, [id]);

  const fetchTask = async () => {
    try {
      const response = await axios.get(`http://localhost:5000/api/tasks/${id}`);
      setTask(response.data);
    } catch (error) {
      console.error('Error fetching task:', error);
    }
  };

  const fetchMessages = async () => {
    try {
      const response = await axios.get(`http://localhost:5000/api/messages/task/${id}`);
      setMessages(response.data);
    } catch (error) {
      console.error('Error fetching messages:', error);
    }
  };

  const sendMessage = async () => {
    if (!newMessage.trim()) return;

    try {
      // For demo, assume the other user is the client (if current user is tasker) or vice versa
      const receiverId = user.id === task.client_id ? task.tasker_id : task.client_id;
      
      const messageData = {
        taskId: parseInt(id),
        receiverId: receiverId || task.client_id, // Fallback to client if no tasker
        content: newMessage
      };

      const response = await axios.post('http://localhost:5000/api/messages', messageData);
      
      // Emit socket event for real-time
      socket.emit('send_message', {
        ...response.data,
        taskId: id
      });

      setNewMessage('');
    } catch (error) {
      console.error('Error sending message:', error);
    }
  };

  const handleAssignTask = async () => {
    try {
      await axios.patch(`http://localhost:5000/api/tasks/${id}/status`, {
        status: 'assigned'
      });
      fetchTask();
    } catch (error) {
      console.error('Error assigning task:', error);
    }
  };

  if (!task) {
    return (
      <Container>
        <Typography>Loading...</Typography>
      </Container>
    );
  }

  return (
    <Box sx={{ flexGrow: 1, minHeight: '100vh', background: 'linear-gradient(135deg, #0a0a0a 0%, #1a1a2e 50%, #16213e 100%)' }}>
      <AppBar position="static" sx={{ background: 'transparent', boxShadow: 'none', borderBottom: '1px solid #333' }}>
        <Toolbar>
          <IconButton onClick={() => navigate('/dashboard')} sx={{ color: '#00ff88', mr: 2 }}>
            <ArrowBack />
          </IconButton>
          <Typography variant="h6" component="div" sx={{ flexGrow: 1, color: '#00ff88' }}>
            Task Details
          </Typography>
        </Toolbar>
      </AppBar>

      <Container sx={{ mt: 4, mb: 4 }}>
        <Grid container spacing={3}>
          <Grid item xs={12} md={8}>
            <Paper sx={{ p: 3, background: 'rgba(26, 26, 26, 0.8)', backdropFilter: 'blur(10px)' }}>
              <Typography variant="h4" sx={{ color: '#00ff88', mb: 2 }}>
                {task.title}
              </Typography>
              
              <Box sx={{ mb: 3 }}>
                <Chip 
                  label={task.status} 
                  color={
                    task.status === 'open' ? 'success' :
                    task.status === 'assigned' ? 'warning' :
                    task.status === 'completed' ? 'default' : 'error'
                  }
                  sx={{ mr: 1 }}
                />
                <Chip 
                  label={`$${task.budget}`} 
                  variant="outlined"
                  sx={{ color: '#00ff88', borderColor: '#00ff88', mr: 1 }}
                />
                <Chip 
                  label={task.category} 
                  variant="outlined"
                  sx={{ color: '#8a2be2', borderColor: '#8a2be2' }}
                />
              </Box>

              <Typography variant="body1" sx={{ color: '#ccc', mb: 3 }}>
                {task.description}
              </Typography>

              <Box sx={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: 2, mb: 3 }}>
                <Box>
                  <Typography variant="caption" sx={{ color: '#888' }}>Location</Typography>
                  <Typography sx={{ color: '#fff' }}>{task.location}</Typography>
                </Box>
                <Box>
                  <Typography variant="caption" sx={{ color: '#888' }}>Due Date</Typography>
                  <Typography sx={{ color: '#fff' }}>
                    {new Date(task.due_date).toLocaleDateString()}
                  </Typography>
                </Box>
                <Box>
                  <Typography variant="caption" sx={{ color: '#888' }}>Client</Typography>
                  <Typography sx={{ color: '#fff' }}>{task.client_name}</Typography>
                </Box>
                {task.tasker_name && (
                  <Box>
                    <Typography variant="caption" sx={{ color: '#888' }}>Tasker</Typography>
                    <Typography sx={{ color: '#fff' }}>{task.tasker_name}</Typography>
                  </Box>
                )}
              </Box>

              {task.status === 'open' && user.id !== task.client_id && (
                <Button
                  variant="contained"
                  onClick={handleAssignTask}
                  sx={{
                    background: 'linear-gradient(45deg, #00ff88 30%, #00cc66 90%)',
                    '&:hover': {
                      background: 'linear-gradient(45deg, #00cc66 30%, #009944 90%)',
                    }
                  }}
                >
                  Take This Task
                </Button>
              )}
            </Paper>
          </Grid>

          <Grid item xs={12} md={4}>
            <Paper sx={{ 
              p: 3, 
              background: 'rgba(26, 26, 26, 0.8)', 
              backdropFilter: 'blur(10px)',
              height: '500px',
              display: 'flex',
              flexDirection: 'column'
            }}>
              <Typography variant="h6" sx={{ color: '#00ff88', mb: 2 }}>
                Messages
              </Typography>
              
              <List sx={{ flexGrow: 1, overflow: 'auto', mb: 2 }}>
                {messages.map((message) => (
                  <ListItem key={message.id} alignItems="flex-start">
                    <ListItemAvatar>
                      <Avatar sx={{ bgcolor: message.sender_id === user.id ? '#00ff88' : '#8a2be2' }}>
                        <Person />
                      </Avatar>
                    </ListItemAvatar>
                    <ListItemText
                      primary={
                        <Box>
                          <Typography variant="subtitle2" sx={{ color: '#fff' }}>
                            {message.sender_name}
                          </Typography>
                          <Typography variant="body2" sx={{ color: '#ccc', mt: 0.5 }}>
                            {message.content}
                          </Typography>
                        </Box>
                      }
                      secondary={
                        <Typography variant="caption" sx={{ color: '#666' }}>
                          {new Date(message.created_at).toLocaleTimeString()}
                        </Typography>
                      }
                    />
                  </ListItem>
                ))}
              </List>

              <Box sx={{ display: 'flex', gap: 1 }}>
                <TextField
                  fullWidth
                  size="small"
                  placeholder="Type a message..."
                  value={newMessage}
                  onChange={(e) => setNewMessage(e.target.value)}
                  onKeyPress={(e) => e.key === 'Enter' && sendMessage()}
                  sx={{
                    '& .MuiOutlinedInput-root': {
                      '& fieldset': { borderColor: '#444' },
                      '&:hover fieldset': { borderColor: '#00ff88' },
                    }
                  }}
                />
                <IconButton 
                  onClick={sendMessage}
                  sx={{ color: '#00ff88' }}
                >
                  <Send />
                </IconButton>
              </Box>
            </Paper>
          </Grid>
        </Grid>
      </Container>
    </Box>
  );
};

export default TaskDetail;
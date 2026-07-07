import React, { useEffect, useRef, useState } from 'react';
import { Box, TextField, IconButton, Paper, Typography, Avatar, Stack } from '@mui/material';
import SendRoundedIcon from '@mui/icons-material/SendRounded';
import { getSocket } from '../services/socket';
import { getMessages } from '../services/messageService';
import useAuth from '../hooks/useAuth';
import { formatDate } from '../utils/formatDate';

// Real-time chat between the complaint owner and the assigned agent, backed by Socket.IO
const ChatBox = ({ complaintId }) => {
  const { user } = useAuth();
  const [messages, setMessages] = useState([]);
  const [text, setText] = useState('');
  const bottomRef = useRef(null);

  useEffect(() => {
    let socket;

    const load = async () => {
      const res = await getMessages(complaintId);
      setMessages(res.data.messages);
    };
    load();

    socket = getSocket();
    socket.emit('joinComplaintRoom', complaintId);

    const handleNewMessage = (msg) => {
      if (msg.complaintId === complaintId) {
        setMessages((prev) => [...prev, msg]);
      }
    };
    socket.on('newMessage', handleNewMessage);

    return () => {
      socket.emit('leaveComplaintRoom', complaintId);
      socket.off('newMessage', handleNewMessage);
    };
  }, [complaintId]);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const handleSend = () => {
    if (!text.trim()) return;
    const socket = getSocket();
    socket.emit('sendMessage', { complaintId, text: text.trim() });
    setText('');
  };

  return (
    <Paper variant="outlined" sx={{ display: 'flex', flexDirection: 'column', height: 420 }}>
      <Box sx={{ p: 2, borderBottom: '1px solid #e5e9ef', bgcolor: '#f9fafb' }}>
        <Typography variant="subtitle1" fontWeight={600}>Live Chat</Typography>
      </Box>

      <Box sx={{ flexGrow: 1, overflowY: 'auto', p: 2 }}>
        {messages.length === 0 && (
          <Typography variant="body2" color="text.secondary" textAlign="center" sx={{ mt: 4 }}>
            No messages yet. Say hello!
          </Typography>
        )}
        <Stack spacing={1.5}>
          {messages.map((m) => {
            const isMine = m.senderId === user._id || m.senderId?._id === user._id;
            return (
              <Box
                key={m._id}
                sx={{
                  display: 'flex',
                  justifyContent: isMine ? 'flex-end' : 'flex-start',
                }}
              >
                <Box sx={{ maxWidth: '75%' }}>
                  <Box
                    sx={{
                      bgcolor: isMine ? 'primary.main' : '#eef1f5',
                      color: isMine ? '#fff' : 'text.primary',
                      px: 1.5,
                      py: 1,
                      borderRadius: 2,
                    }}
                  >
                    <Typography variant="body2">{m.text}</Typography>
                  </Box>
                  <Typography variant="caption" color="text.secondary" sx={{ display: 'block', mt: 0.3, textAlign: isMine ? 'right' : 'left' }}>
                    {m.senderRole} • {formatDate(m.timestamp || m.createdAt)}
                  </Typography>
                </Box>
              </Box>
            );
          })}
        </Stack>
        <div ref={bottomRef} />
      </Box>

      <Box sx={{ p: 1.5, borderTop: '1px solid #e5e9ef', display: 'flex', gap: 1 }}>
        <TextField
          fullWidth
          size="small"
          placeholder="Type a message..."
          value={text}
          onChange={(e) => setText(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && handleSend()}
        />
        <IconButton color="primary" onClick={handleSend}>
          <SendRoundedIcon />
        </IconButton>
      </Box>
    </Paper>
  );
};

export default ChatBox;

import React, { useEffect, useState } from 'react';
import Container from '@mui/material/Container';
import Typography from '@mui/material/Typography';
import List from '@mui/material/List';
import ListItem from '@mui/material/ListItem';

const API_BASE = 'http://localhost:5000';

function StatsPage() {
  const [urls, setUrls] = useState([]);
  const [now, setNow] = useState(Date.now());

  useEffect(() => {
    fetch(`${API_BASE}/api/urls`)
      .then(res => res.json())
      .then(setUrls);
  }, []);

  useEffect(() => {
    const interval = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(interval);
  }, []);

  return (
    <Container maxWidth="sm" sx={{ mt: 4, bgcolor: 'white', borderRadius: 2, fontFamily: 'Times New Roman, Times, serif', p: 2 }}>
      <Typography variant="h4" align="center" gutterBottom sx={{ color: '#333', fontWeight: 600 }}>
        URL Shortener Statistics
      </Typography>
      <List sx={{ bgcolor: '#fff', borderRadius: 2, p: 1, width: '100%' }}>
        {urls.map(u => {
          let timeLeft = '';
          let expired = false;
          if (u.expiresAt) {
            const expires = new Date(u.expiresAt);
            const diff = expires - now;
            if (diff <= 0) {
              expired = true;
              timeLeft = 'Expired';
            } else {
              const mins = Math.floor(diff / 60000);
              const secs = Math.floor((diff % 60000) / 1000);
              timeLeft = `${mins}m ${secs}s left`;
            }
          }
          return (
            <ListItem key={u._id} sx={{ py: 1, px: 1, fontFamily: 'Times New Roman, Times, serif', flexDirection: 'column', alignItems: 'flex-start', gap: 1 }}>
              <span style={{ color: '#888', fontSize: 14, fontWeight: 600 }}>Short URL:</span>
              <a
                href={`${API_BASE}/${u.shortCode}`}
                target="_blank"
                rel="noopener noreferrer"
                style={{
                  color: expired ? '#aaa' : '#1976d2',
                  fontWeight: 500,
                  textDecoration: expired ? 'line-through' : 'underline',
                  fontFamily: 'Times New Roman, Times, serif',
                  padding: '2px 0',
                  wordBreak: 'break-all',
                  maxWidth: '100%',
                  display: 'block'
                }}
              >
                {`${API_BASE}/${u.shortCode}`}
              </a>
              <span style={{ color: '#888', fontSize: 14, fontWeight: 600, marginTop: 8 }}>Original URL:</span>
              <a
                href={u.originalUrl}
                target="_blank"
                rel="noopener noreferrer"
                style={{
                  color: expired ? '#aaa' : '#444',
                  fontFamily: 'Times New Roman, Times, serif',
                  padding: '2px 0',
                  wordBreak: 'break-all',
                  maxWidth: '100%',
                  display: 'block',
                  textDecoration: expired ? 'line-through' : 'none'
                }}
              >
                {u.originalUrl}
              </a>
              <span style={{ color: expired ? '#d32f2f' : '#388e3c', fontWeight: 600, marginTop: 4 }}>{timeLeft}</span>
              <span style={{ color: expired ? '#d32f2f' : '#388e3c', fontWeight: 600, marginTop: 4 }}>Status: {expired ? 'Expired' : 'Active'}</span>
            </ListItem>
          );
        })}
      </List>
    </Container>
  );
}

export default StatsPage;

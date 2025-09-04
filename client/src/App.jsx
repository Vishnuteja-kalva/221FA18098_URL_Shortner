



import React, { useState, useEffect } from 'react';
import Container from '@mui/material/Container';
import Typography from '@mui/material/Typography';
import TextField from '@mui/material/TextField';
import Button from '@mui/material/Button';
import List from '@mui/material/List';
import ListItem from '@mui/material/ListItem';
import IconButton from '@mui/material/IconButton';
import ContentCopyIcon from '@mui/icons-material/ContentCopy';

const API_BASE = 'http://localhost:5000';

function App() {
  const [url, setUrl] = useState('');
  const [customCode, setCustomCode] = useState('');
  const [urls, setUrls] = useState([]);
  const [shortened, setShortened] = useState('');
  const [copyMsg, setCopyMsg] = useState('');

  useEffect(() => {
    fetch(`${API_BASE}/api/urls`)
      .then(res => res.json())
      .then(setUrls);
  }, [shortened]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setShortened('');
    setCopyMsg('');
    const body = customCode ? { originalUrl: url, shortCode: customCode } : { originalUrl: url };
    const res = await fetch(`${API_BASE}/api/shorten`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(body)
    });
    const data = await res.json();
    if (data.shortCode) {
      setShortened(`${API_BASE}/${data.shortCode}`);
      setUrl('');
      setCustomCode('');
    }
  };

  const handleCopy = (shortUrl) => {
    navigator.clipboard.writeText(shortUrl);
    setCopyMsg('Copied!');
    setTimeout(() => setCopyMsg(''), 1200);
  };

  return (
  <Container maxWidth="sm" sx={{ mt: 4, bgcolor: 'white', borderRadius: 2, fontFamily: 'Times New Roman, Times, serif', p: 2, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center',marginLeft: '125px' }}>
      <Typography variant="h4" align="center" gutterBottom sx={{ color: '#333', fontWeight: 600, fontFamily: 'Times New Roman, Times, serif' }}>
        URL Shortener
      </Typography>
      <form onSubmit={handleSubmit} style={{ display: 'flex', gap: 8, marginBottom: 24, justifyContent: 'center', alignItems: 'center', width: '100%' }}>
        <TextField
          label="Enter URL to shorten"
          type="url"
          value={url}
          onChange={e => setUrl(e.target.value)}
          required
          fullWidth
          InputLabelProps={{ style: { fontFamily: 'Times New Roman, Times, serif' } }}
          inputProps={{ style: { fontFamily: 'Times New Roman, Times, serif', padding: '10px' } }}
        />
        <TextField
          label="Custom short code (optional)"
          type="text"
          value={customCode}
          onChange={e => setCustomCode(e.target.value)}
          fullWidth
          InputLabelProps={{ style: { fontFamily: 'Times New Roman, Times, serif' } }}
          inputProps={{ style: { fontFamily: 'Times New Roman, Times, serif', padding: '10px' } }}
        />
        <Button type="submit" variant="contained" sx={{ bgcolor: '#1976d2', color: '#fff', fontFamily: 'Times New Roman, Times, serif', textTransform: 'none', fontWeight: 500, px: 3 }}>
          Shorten
        </Button>
      </form>
      {shortened && (
  <div style={{ marginBottom: 16, display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'wrap', fontFamily: 'Times New Roman, Times, serif', justifyContent: 'center' }}>
          <span style={{ color: '#444', fontWeight: 600 }}>Short URL:</span>
          <a href={shortened} target="_blank" rel="noopener noreferrer" style={{ color: '#1976d2', fontWeight: 500, textDecoration: 'underline', fontFamily: 'Times New Roman, Times, serif', padding: '2px 8px', wordBreak: 'break-all' }}>{shortened}</a>
          <IconButton sx={{ color: '#1976d2', p: 1 }} onClick={() => handleCopy(shortened)}>
            <ContentCopyIcon />
          </IconButton>
          <span style={{ color: '#388e3c', fontFamily: 'Times New Roman, Times, serif', paddingLeft: 8 }}>{copyMsg}</span>
        </div>
      )}
      <Typography variant="h6" sx={{ mt: 4, mb: 2, color: '#333', fontWeight: 600, fontFamily: 'Times New Roman, Times, serif' }}>All Shortened URLs</Typography>
      <List sx={{ bgcolor: '#fff', borderRadius: 2, p: 1, width: '100%' }}>
        {urls.map(u => {
          let timeLeft = '';
          let expired = false;
          if (u.expiresAt) {
            const expires = new Date(u.expiresAt);
            const now = new Date();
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
              <IconButton edge="end" sx={{ color: expired ? '#aaa' : '#1976d2', p: 1 }} onClick={() => handleCopy(`${API_BASE}/${u.shortCode}`)} disabled={expired}>
                <ContentCopyIcon />
              </IconButton>
            </ListItem>
          );
        })}
      </List>
    </Container>
  );
}

export default App;

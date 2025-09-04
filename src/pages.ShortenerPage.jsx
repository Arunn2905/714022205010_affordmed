import { useState } from 'react';
import { Container, Typography, Button, Stack, Alert } from '@mui/material';
import UrlInputRow from './components.UrlInputRow';
import ResultCard from './components.ResultCard';
import { createShortUrls } from './services.shortenerService';
import { logger } from './services.logger';

export default function ShortenerPage() {
  const [rows, setRows] = useState([
    { longUrl: '', minutes: '', preferred: '' },
    { longUrl: '', minutes: '', preferred: '' },
    { longUrl: '', minutes: '', preferred: '' },
    { longUrl: '', minutes: '', preferred: '' },
    { longUrl: '', minutes: '', preferred: '' },
  ]);
  const [results, setResults] = useState([]);
  const [error, setError] = useState('');

  const onChange = (idx, value) => {
    const next = [...rows];
    next[idx] = value;
    setRows(next);
  };

  const submit = async () => {
    setError('');
    const nonEmpty = rows.filter(r => r.longUrl && r.longUrl.trim() !== '');
    if (nonEmpty.length === 0) {
      setError('Please enter at least one URL.');
      return;
    }
    try {
      const res = await createShortUrls(nonEmpty); // Await the async function
      setResults(res);
      logger.info('bulk_create_attempt', { count: nonEmpty.length });
    } catch (err) {
      setError('An error occurred while creating short URLs.');
      logger.error('bulk_create_error', err);
    }
  };

  return (
    <Container sx={{ py: 4 }}>
      <Typography variant="h4" gutterBottom>URL Shortener</Typography>
      <Typography sx={{ mb: 2 }}>Enter up to 5 URLs with optional validity (minutes) and preferred shortcode.</Typography>
      {rows.map((r, i) => (
        <UrlInputRow key={i} index={i} value={r} onChange={onChange} />
      ))}
      {error && <Alert severity="warning" sx={{ mb: 2 }}>{error}</Alert>}
      <Stack direction="row" spacing={2} sx={{ mb: 3 }}>
        <Button variant="contained" onClick={submit}>Create Short Links</Button>
        <Button
          variant="outlined"
          onClick={() => {
            setRows([
              { longUrl: '', minutes: '', preferred: '' },
              { longUrl: '', minutes: '', preferred: '' },
              { longUrl: '', minutes: '', preferred: '' },
              { longUrl: '', minutes: '', preferred: '' },
              { longUrl: '', minutes: '', preferred: '' },
            ]);
            setResults([]);
            setError('');
          }}
        >
          Clear
        </Button>
      </Stack>

      {results.filter(r => r.ok).map((r, index) => (
        <ResultCard key={`${r.data.id}-${index}`} rec={r.data} />
      ))}

      {results.filter(r => !r.ok).length > 0 && (
        <Stack spacing={1}>
          <Typography variant="h6">Errors</Typography>
          {results.filter(r => !r.ok).map((r, i) => (
            <Alert key={i} severity="error">{r.error} — {r.input.longUrl}</Alert>
          ))}
        </Stack>
      )}
    </Container>
  );
}
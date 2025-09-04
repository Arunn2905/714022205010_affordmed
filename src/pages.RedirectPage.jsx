import { useEffect, useState } from 'react';
import { useParams, Link as RouterLink } from 'react-router-dom';
import { Container, Typography, CircularProgress, Alert, Button } from '@mui/material';
import { findByCode, recordClick } from './services.shortenerService';
import { logger } from './services.logger';

export default function RedirectPage() {
  const { code } = useParams();
  const [state, setState] = useState({ status: 'loading', msg: '' });

  useEffect(() => {
    const fetchTarget = async () => {
      try {
        const target = await findByCode(code); // Await the async function
        if (!target) {
          logger.warn('redirect_not_found', { code });
          setState({ status: 'error', msg: 'Short URL not found.' });
          return;
        }
        const now = Date.now();
        if (now > target.expiresAt) {
          logger.warn('redirect_expired', { code });
          setState({ status: 'error', msg: 'This short URL has expired.' });
          return;
        }

        const referrer = document.referrer || '';
        const ua = navigator.userAgent;
        const finish = (location) => {
          recordClick(code, { referrer, location, userAgent: ua });
          logger.info('redirect_success', { code });
          window.location.replace(target.longUrl);
        };

        if ('geolocation' in navigator) {
          navigator.geolocation.getCurrentPosition(
            (pos) => {
              const { latitude, longitude } = pos.coords;
              const coarse = `${latitude.toFixed(1)}, ${longitude.toFixed(1)}`;
              finish(coarse);
            },
            () => finish('Unknown'),
            { timeout: 1500 }
          );
        } else {
          finish('Unknown');
        }
      } catch (error) {
        logger.error('redirect_error', { code, error });
        setState({ status: 'error', msg: 'An error occurred while processing the redirect.' });
      }
    };

    fetchTarget();
  }, [code]);

  if (state.status === 'loading') {
    return (
      <Container sx={{ py: 6, textAlign: 'center' }}>
        <CircularProgress />
        <Typography sx={{ mt: 2 }}>Redirecting…</Typography>
      </Container>
    );
  }

  return (
    <Container sx={{ py: 6, textAlign: 'center' }}>
      <Alert severity="error" sx={{ mb: 2 }}>{state.msg}</Alert>
      <Button variant="contained" component={RouterLink} to="/">Go to Shortener</Button>
    </Container>
  );
}
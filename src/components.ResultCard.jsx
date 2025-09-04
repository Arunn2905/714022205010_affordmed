import { Card, CardContent, Typography, Stack, Chip } from '@mui/material';
import CopyField from './components.CopyField';

export default function ResultCard({ rec }) {
  const base = window.location.origin;
  const shortUrl = `${base}/${rec.code}`;
  const fmt = (ms) => (ms ? new Date(ms).toLocaleString() : 'N/A');

  return (
    <Card sx={{ mb: 2, p: 2 }}>
      <CardContent>
        <Stack spacing={1}>
          <Typography variant="h6">Short link created</Typography>
          <CopyField label="Short URL" value={shortUrl} />
          <CopyField label="Original URL" value={rec.longUrl || 'N/A'} />
          <Stack direction="row" spacing={1}>
            <Chip label={`Created: ${fmt(rec.createdAt)}`} />
            <Chip label={`Expires: ${fmt(rec.expiresAt)}`} />
          </Stack>
        </Stack>
      </CardContent>
    </Card>
  );
}
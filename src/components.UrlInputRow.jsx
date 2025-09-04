import { TextField, Grid } from '@mui/material';

export default function UrlInputRow({ index, value = {}, onChange, disabled = false }) {
  const handle = (key) => (e) => {
    if (typeof onChange === 'function') {
      onChange(index, { ...value, [key]: e.target.value });
    }
  };

  return (
    <Grid container spacing={2} sx={{ mb: 1 }}>
      <Grid item xs={12} md={6}>
        <TextField
          fullWidth
          label={`Original URL #${index + 1}`}
          placeholder="https://example.com/article"
          value={value.longUrl || ''}
          onChange={handle('longUrl')}
          disabled={disabled}
          aria-label={`Original URL input for row ${index + 1}`}
        />
      </Grid>
      <Grid item xs={6} md={3}>
        <TextField
          fullWidth
          label="Validity (minutes, optional)"
          type="number"
          value={value.minutes || ''}
          onChange={handle('minutes')}
          disabled={disabled}
          aria-label={`Validity input for row ${index + 1}`}
        />
      </Grid>
      <Grid item xs={6} md={3}>
        <TextField
          fullWidth
          label="Preferred Shortcode (optional)"
          placeholder="my-code"
          value={value.preferred || ''}
          onChange={handle('preferred')}
          disabled={disabled}
          aria-label={`Preferred shortcode input for row ${index + 1}`}
        />
      </Grid>
    </Grid>
  );
}
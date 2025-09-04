import { useState, useEffect } from 'react';
import { Container, Typography, Card, CardContent, Chip, Stack, Divider } from '@mui/material';
import { getAll, getClicks } from './services.shortenerService';
import ClickTable from './components.ClickTable';

export default function StatsPage() {
  const [all, setAll] = useState([]);
  const [clicks, setClicks] = useState({});
  const fmt = (ms) => (ms ? new Date(ms).toLocaleString() : 'N/A');

  useEffect(() => {
    const fetchData = async () => {
      const allData = await getAll();
      setAll(allData);

      const clicksData = {};
      for (const item of allData) {
        clicksData[item.code] = await getClicks(item.code);
      }
      setClicks(clicksData);
    };

    fetchData();
  }, []);

  return (
    <Container sx={{ py: 4 }}>
      <Typography variant="h4" gutterBottom>URL Shortener Statistics</Typography>
      {all.length === 0 && <Typography>No data yet. Create a short link first.</Typography>}
      {all.map(item => (
        <Card key={item.id} sx={{ mb: 3 }}>
          <CardContent>
            <Typography variant="h6" gutterBottom>{window.location.origin}/{item.code}</Typography>
            <Stack direction="row" spacing={1} sx={{ mb: 1 }}>
              <Chip label={`Created: ${fmt(item.createdAt)}`} />
              <Chip label={`Expires: ${fmt(item.expiresAt)}`} />
              <Chip color="primary" label={`Total Clicks: ${item.totalClicks}`} />
            </Stack>
            <Divider sx={{ my: 2 }} />
            <Typography variant="subtitle1" sx={{ mb: 1 }}>Click Details</Typography>
            <ClickTable rows={clicks[item.code] || []} />
          </CardContent>
        </Card>
      ))}
    </Container>
  );
}
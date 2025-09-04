import { Table, TableHead, TableRow, TableCell, TableBody, Paper, TableContainer } from '@mui/material'

export default function ClickTable({ rows = [] }) {
  const data = rows.map((r, i) => ({ id: i + 1, ...r }));

  return (
    <TableContainer component={Paper}>
      <Table>
        <TableHead>
          <TableRow>
            <TableCell>ID</TableCell>
            <TableCell>Timestamp</TableCell>
            <TableCell>Source</TableCell>
            <TableCell>Coarse Location</TableCell>
            <TableCell>User Agent</TableCell>
          </TableRow>
        </TableHead>
        <TableBody>
          {data.length > 0 ? (
            data.map(row => (
              <TableRow key={row.id}>
                <TableCell>{row.id}</TableCell>
                <TableCell>{row.ts ? new Date(row.ts).toLocaleString() : 'N/A'}</TableCell>
                <TableCell>{row.referrer || 'Direct'}</TableCell>
                <TableCell>{row.location || 'Unknown'}</TableCell>
                <TableCell sx={{ maxWidth: 240, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                  {row.userAgent}
                </TableCell>
              </TableRow>
            ))
          ) : (
            <TableRow>
              <TableCell colSpan={5} align="center">
                No data available
              </TableCell>
            </TableRow>
          )}
        </TableBody>
      </Table>
    </TableContainer>
  );
}
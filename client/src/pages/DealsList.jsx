import { useEffect, useState } from 'react';
import { Box, CircularProgress, Stack, Typography } from '@mui/material';
import DataTable from '../components/DataTable';
import { fetchDeals } from '../api/deals';

export default function DealsList() {
  const [deals, setDeals] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const load = async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await fetchDeals();
      setDeals(res.data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    load();
  }, []);

  const columns = [
    { field: 'title', headerName: 'Title' },
    { field: 'lead_name', headerName: 'Lead' },
    { field: 'stage', headerName: 'Stage' },
    { field: 'amount', headerName: 'Amount', render: (row) => `$${row.amount}` },
    { field: 'expected_close_date', headerName: 'Expected Close' },
  ];

  return (
    <Box>
      <Stack direction="row" justifyContent="space-between" mb={2}>
        <Typography variant="h5">Deals</Typography>
      </Stack>
      {loading && <CircularProgress />}
      {error && (
        <Typography color="error" mb={2}>
          {error}
        </Typography>
      )}
      {!loading && <DataTable columns={columns} rows={deals} />}
    </Box>
  );
}


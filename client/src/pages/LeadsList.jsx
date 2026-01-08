import { useEffect, useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Box,
  Button,
  Chip,
  CircularProgress,
  IconButton,
  Stack,
  Typography,
} from '@mui/material';
import EditIcon from '@mui/icons-material/Edit';
import DeleteIcon from '@mui/icons-material/Delete';
import VisibilityIcon from '@mui/icons-material/Visibility';
import AddIcon from '@mui/icons-material/Add';
import { fetchLeads, deleteLead } from '../api/leads';
import { fetchLeadSources } from '../api/leadSources';
import DataTable from '../components/DataTable';
import LeadFilters from '../components/LeadFilters';

const STATUSES = ['New', 'Qualified', 'Opportunity', 'Negotiation', 'Proposal', 'Won', 'Lost'];

export default function LeadsList() {
  const [leads, setLeads] = useState([]);
  const [sources, setSources] = useState([]);
  const [filters, setFilters] = useState({});
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const navigate = useNavigate();

  const loadData = async () => {
    setLoading(true);
    setError(null);
    try {
      const [leadRes, sourceRes] = await Promise.all([
        fetchLeads(filters),
        fetchLeadSources(),
      ]);
      setLeads(leadRes.data);
      setSources(sourceRes.data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [JSON.stringify(filters)]);

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this lead?')) return;
    await deleteLead(id);
    loadData();
  };

  const columns = useMemo(
    () => [
      { field: 'name', headerName: 'Name' },
      { field: 'email', headerName: 'Email' },
      { field: 'phone', headerName: 'Phone' },
      { field: 'company', headerName: 'Company' },
      {
        field: 'status',
        headerName: 'Status',
        render: (row) => <Chip label={row.status} color="primary" size="small" />,
      },
      { field: 'source_name', headerName: 'Source' },
      {
        field: 'value',
        headerName: 'Value',
        render: (row) => (row.value ? `$${row.value}` : '-'),
      },
      {
        field: 'actions',
        headerName: 'Actions',
        render: (row) => (
          <Stack direction="row" spacing={1}>
            <IconButton size="small" onClick={() => navigate(`/leads/${row.id}`)}>
              <VisibilityIcon fontSize="small" />
            </IconButton>
            <IconButton size="small" onClick={() => navigate(`/leads/${row.id}/edit`)}>
              <EditIcon fontSize="small" />
            </IconButton>
            <IconButton size="small" color="error" onClick={() => handleDelete(row.id)}>
              <DeleteIcon fontSize="small" />
            </IconButton>
          </Stack>
        ),
      },
    ],
    [navigate],
  );

  return (
    <Box>
      <Stack direction="row" justifyContent="space-between" alignItems="center" mb={2}>
        <Typography variant="h5">Leads</Typography>
        <Button variant="contained" startIcon={<AddIcon />} onClick={() => navigate('/leads/new')}>
          New Lead
        </Button>
      </Stack>

      <LeadFilters
        status={filters.status}
        source={filters.source}
        search={filters.search}
        statuses={STATUSES}
        sources={sources}
        onChange={(change) => setFilters((prev) => ({ ...prev, ...change }))}
      />

      {loading && <CircularProgress />}
      {error && (
        <Typography color="error" mb={2}>
          {error}
        </Typography>
      )}
      {!loading && <DataTable columns={columns} rows={leads} />}
    </Box>
  );
}


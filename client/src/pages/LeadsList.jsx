import { useEffect, useMemo, useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import {
  Alert,
  Box,
  Button,
  Chip,
  CircularProgress,
  IconButton,
  MenuItem,
  Select,
  Skeleton,
  Snackbar,
  Stack,
  Typography,
} from '@mui/material';
import EditIcon from '@mui/icons-material/Edit';
import DeleteIcon from '@mui/icons-material/Delete';
import VisibilityIcon from '@mui/icons-material/Visibility';
import AddIcon from '@mui/icons-material/Add';
import { fetchLeads, deleteLead, updateLeadStatus } from '../api/leads';
import { fetchLeadSources } from '../api/leadSources';
import DataTable from '../components/DataTable';
import LeadFilters from '../components/LeadFilters';

const STATUSES = ['New', 'Qualified', 'Opportunity', 'Won', 'Lost'];

const STATUS_COLORS = {
  New: 'info',
  Qualified: 'success',
  Opportunity: 'warning',
  Won: 'success',
  Lost: 'error',
};

// Simple helper to map valid next transitions for the quick actions dropdown.
const NEXT_STATUS_OPTIONS = {
  New: ['Qualified', 'Lost'],
  Qualified: ['Opportunity', 'Lost'],
  Opportunity: ['Won', 'Lost'],
  Won: [],
  Lost: [],
};

export default function LeadsList() {
  const [leads, setLeads] = useState([]);
  const [sources, setSources] = useState([]);
  const [filters, setFilters] = useState({});
  const [searchInput, setSearchInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [totalLeads, setTotalLeads] = useState(null);
  const [filteredCount, setFilteredCount] = useState(0);
  const [snackbar, setSnackbar] = useState({ open: false, message: '', severity: 'success' });
  const navigate = useNavigate();
  const [searchParams, setSearchParams] = useSearchParams();

  // Initialise filters from URL query params once on mount
  useEffect(() => {
    const initial = {};
    const status = searchParams.get('status') || undefined;
    const source = searchParams.get('source') || undefined;
    const search = searchParams.get('search') || undefined;
    if (status) initial.status = status;
    if (source) initial.source = source;
    if (search) {
      initial.search = search;
      setSearchInput(search);
    }
    if (Object.keys(initial).length) {
      setFilters(initial);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Persist filters into URL query params
  useEffect(() => {
    const next = {};
    if (filters.status) next.status = filters.status;
    if (filters.source) next.source = filters.source;
    if (filters.search) next.search = filters.search;
    setSearchParams(next);
  }, [filters, setSearchParams]);

  const loadData = async () => {
    setLoading(true);
    setError(null);
    try {
      const [leadRes, sourceRes, allLeadsRes] = await Promise.all([
        fetchLeads(filters),
        fetchLeadSources(),
        // Fetch unfiltered leads once to compute total count for UX.
        fetchLeads(),
      ]);
      setLeads(leadRes.data);
      setFilteredCount(leadRes.data.length);
      setTotalLeads(allLeadsRes.data.length);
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

  // Debounce search input and sync into filters.search
  useEffect(() => {
    const handle = setTimeout(() => {
      setFilters((prev) => ({
        ...prev,
        search: searchInput || undefined,
      }));
    }, 500);
    return () => clearTimeout(handle);
  }, [searchInput]);

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this lead?')) return;
    await deleteLead(id);
    await loadData();
    setSnackbar({ open: true, message: 'Lead deleted', severity: 'success' });
  };

  const handleStatusQuickChange = async (lead) => {
    const options = NEXT_STATUS_OPTIONS[lead.status] || [];
    if (!options.length) return;
    // For a compact inline UX, just move to the first logical next step in the pipeline.
    const next = options[0];
    if ((next === 'Won' || next === 'Lost') && !window.confirm(`Mark lead as ${next}?`)) {
      return;
    }
    try {
      await updateLeadStatus(lead.id, { status: next });
      await loadData();
      setSnackbar({ open: true, message: `Lead marked as ${next}`, severity: 'success' });
    } catch (err) {
      setSnackbar({
        open: true,
        message: err?.response?.data?.message || err.message || 'Failed to update status',
        severity: 'error',
      });
    }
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
        render: (row) => (
          <Stack direction="row" spacing={1} alignItems="center">
            <Chip
              label={row.status}
              size="small"
              color={STATUS_COLORS[row.status] || 'default'}
              variant={row.status === 'Won' ? 'filled' : 'outlined'}
            />
            {NEXT_STATUS_OPTIONS[row.status]?.length > 0 && (
              <Select
                size="small"
                value=""
                displayEmpty
                onChange={() => handleStatusQuickChange(row)}
                renderValue={() => 'Next'}
                sx={{ minWidth: 80 }}
              >
                {NEXT_STATUS_OPTIONS[row.status].map((s) => (
                  <MenuItem key={s} value={s}>
                    {s}
                  </MenuItem>
                ))}
              </Select>
            )}
          </Stack>
        ),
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
        search={searchInput}
        statuses={STATUSES}
        sources={sources}
        onChange={(change) => {
          if (Object.prototype.hasOwnProperty.call(change, 'search')) {
            setSearchInput(change.search || '');
            // the debounced effect will update filters.search
            setFilters((prev) => ({ ...prev, search: change.search || undefined }));
          } else {
            setFilters((prev) => ({ ...prev, ...change }));
          }
        }}
      />

      {loading && (
        <Box mt={2}>
          <Skeleton variant="rounded" height={40} sx={{ mb: 1 }} />
          <Skeleton variant="rounded" height={40} sx={{ mb: 1 }} />
          <Skeleton variant="rounded" height={40} sx={{ mb: 1 }} />
        </Box>
      )}
      {error && (
        <Typography color="error" mb={2}>
          {error}
        </Typography>
      )}
      {!loading && <DataTable columns={columns} rows={leads} />}

      <Box mt={2}>
        <Typography variant="body2" color="text.secondary">
          {totalLeads === null
            ? `Showing ${filteredCount} leads`
            : `Showing ${filteredCount} of ${totalLeads} leads`}
        </Typography>
      </Box>

      <Snackbar
        open={snackbar.open}
        autoHideDuration={3000}
        onClose={() => setSnackbar((prev) => ({ ...prev, open: false }))}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }}
      >
        <Alert
          onClose={() => setSnackbar((prev) => ({ ...prev, open: false }))}
          severity={snackbar.severity}
          sx={{ width: '100%' }}
        >
          {snackbar.message}
        </Alert>
      </Snackbar>
    </Box>
  );
}


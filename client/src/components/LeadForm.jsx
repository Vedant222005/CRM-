import { useEffect, useState } from 'react';
import {
  Box,
  Button,
  CircularProgress,
  FormControl,
  InputLabel,
  MenuItem,
  Select,
  Stack,
  TextField,
  Typography,
} from '@mui/material';
import { fetchLeadSources } from '../api/leadSources';

const STATUSES = ['New', 'Qualified', 'Opportunity', 'Negotiation', 'Proposal', 'Won', 'Lost'];

export default function LeadForm({ initialValues = {}, onSubmit, submitting }) {
  const [form, setForm] = useState({
    name: '',
    email: '',
    phone: '',
    company: '',
    status: 'New',
    source_id: '',
    value: '',
    ...initialValues,
  });
  const [sources, setSources] = useState([]);
  const [loadingSources, setLoadingSources] = useState(true);
  const [sourcesError, setSourcesError] = useState(null);

  const loadSources = () => {
    setLoadingSources(true);
    setSourcesError(null);
    fetchLeadSources()
      .then((res) => {
        // Handle both direct array response and wrapped response
        const sourcesData = Array.isArray(res.data) ? res.data : res.data?.data || [];
        setSources(sourcesData);
        // eslint-disable-next-line no-console
        console.log('Loaded sources:', sourcesData);
      })
      .catch((err) => {
        setSourcesError(err.message);
        // eslint-disable-next-line no-console
        console.error('Failed to load sources:', err);
      })
      .finally(() => setLoadingSources(false));
  };

  useEffect(() => {
    loadSources();
  }, []);

  // Update form when initialValues change (for edit mode)
  useEffect(() => {
    if (initialValues && Object.keys(initialValues).length > 0) {
      setForm((prev) => ({
        ...prev,
        ...initialValues,
        // Ensure source_id is properly set (handle both number and string)
        source_id: initialValues.source_id !== null && initialValues.source_id !== undefined 
          ? initialValues.source_id 
          : '',
      }));
    }
  }, [initialValues]);

  const handleChange = (key, value) => setForm((prev) => ({ ...prev, [key]: value }));

  const handleSubmit = (e) => {
    e.preventDefault();
    
    // Validate source_id is selected
    if (!form.source_id || form.source_id === '') {
      // eslint-disable-next-line no-alert
      alert('Please select a source');
      return;
    }

    onSubmit({
      ...form,
      source_id: Number(form.source_id), // Ensure it's a number
      value: form.value === '' ? null : Number(form.value),
    });
  };

  return (
    <Box component="form" onSubmit={handleSubmit} sx={{ maxWidth: 600, width: '100%' }}>
      <Stack spacing={3}>
        <TextField
          label="Name"
          value={form.name}
          required
          fullWidth
          onChange={(e) => handleChange('name', e.target.value)}
        />
        <TextField
          label="Email"
          value={form.email}
          required
          type="email"
          fullWidth
          onChange={(e) => handleChange('email', e.target.value)}
        />
        <TextField
          label="Phone"
          value={form.phone}
          fullWidth
          onChange={(e) => handleChange('phone', e.target.value)}
        />
        <TextField
          label="Company"
          value={form.company}
          fullWidth
          onChange={(e) => handleChange('company', e.target.value)}
        />
        <FormControl fullWidth>
          <InputLabel id="status-label">Status</InputLabel>
          <Select
            labelId="status-label"
            label="Status"
            value={form.status}
            onChange={(e) => handleChange('status', e.target.value)}
            MenuProps={{
              PaperProps: {
                style: {
                  maxHeight: 300,
                },
              },
            }}
          >
            {STATUSES.map((s) => (
              <MenuItem key={s} value={s}>
                {s}
              </MenuItem>
            ))}
          </Select>
        </FormControl>

        <FormControl fullWidth required error={!form.source_id && form.source_id !== 0}>
          <InputLabel id="source-label">Source</InputLabel>
          <Select
            labelId="source-label"
            label="Source"
            value={form.source_id === null || form.source_id === undefined || form.source_id === '' ? '' : String(form.source_id)}
            onChange={(e) => {
              const val = e.target.value;
              handleChange('source_id', val === '' ? '' : Number(val));
            }}
            disabled={loadingSources}
            MenuProps={{
              PaperProps: {
                style: {
                  maxHeight: 300,
                },
              },
              anchorOrigin: {
                vertical: 'bottom',
                horizontal: 'left',
              },
              transformOrigin: {
                vertical: 'top',
                horizontal: 'left',
              },
            }}
          >
            {loadingSources ? (
              <MenuItem disabled>
                <CircularProgress size={20} sx={{ mr: 1 }} />
                Loading sources...
              </MenuItem>
            ) : sources.length === 0 ? (
              <MenuItem disabled>
                {sourcesError || 'No sources available'}
              </MenuItem>
            ) : (
              sources.map((s) => (
                <MenuItem key={s.id} value={String(s.id)}>
                  {s.name}
                </MenuItem>
              ))
            )}
          </Select>
          {sourcesError && (
            <Typography variant="caption" color="error" sx={{ mt: 0.5, ml: 1.5 }}>
              {sourcesError}
            </Typography>
          )}
          {!loadingSources && sources.length === 0 && !sourcesError && (
            <Typography variant="caption" color="error" sx={{ mt: 0.5, ml: 1.5 }}>
              No lead sources found. Create one via API: POST /api/lead-sources with {"{"}"name": "Website"{"}"}
            </Typography>
          )}
        </FormControl>

        <TextField
          label="Potential Value"
          type="number"
          value={form.value}
          fullWidth
          onChange={(e) => handleChange('value', e.target.value)}
          inputProps={{ min: 0, step: 0.01 }}
        />

        <Button type="submit" variant="contained" disabled={submitting || loadingSources} size="large">
          {submitting ? 'Saving...' : 'Save'}
        </Button>
      </Stack>
    </Box>
  );
}


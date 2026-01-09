import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import {
  Alert,
  Box,
  Button,
  Chip,
  CircularProgress,
  Grid,
  Snackbar,
  Stack,
  Typography,
} from '@mui/material';
import AddIcon from '@mui/icons-material/Add';
import ActivityForm from '../components/ActivityForm';
import ActivityTimeline from '../components/ActivityTimeline';
import { addLeadActivity, fetchLead, updateLeadStatus } from '../api/leads';
import { createDeal } from '../api/deals';

export default function LeadDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [lead, setLead] = useState(null);
  const [loading, setLoading] = useState(true);
  const [savingActivity, setSavingActivity] = useState(false);
  const [snackbar, setSnackbar] = useState({ open: false, message: '', severity: 'success' });

  const loadLead = async () => {
    const res = await fetchLead(id);
    setLead(res.data);
    setLoading(false);
  };

  useEffect(() => {
    loadLead();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [id]);

  const handleAddActivity = async (payload) => {
    setSavingActivity(true);
    try {
      await addLeadActivity(id, payload);
      await loadLead();
      setSnackbar({ open: true, message: 'Activity added', severity: 'success' });
    } catch (err) {
      setSnackbar({
        open: true,
        message: err?.response?.data?.message || err.message || 'Failed to add activity',
        severity: 'error',
      });
    } finally {
      setSavingActivity(false);
    }
  };

  const handleStatusChange = async (newStatus) => {
    if (
      (newStatus === 'Won' || newStatus === 'Lost') &&
      !window.confirm(`Mark lead as ${newStatus}?`)
    ) {
      return;
    }
    try {
      await updateLeadStatus(id, { status: newStatus });
      await loadLead();
      setSnackbar({ open: true, message: `Status updated to ${newStatus}`, severity: 'success' });
    } catch (err) {
      setSnackbar({
        open: true,
        message: err?.response?.data?.message || err.message || 'Failed to update status',
        severity: 'error',
      });
    }
  };

  const handleConvertToDeal = async () => {
    try {
      await createDeal({
        title: lead.name,
        amount: lead.value || 0,
        stage: 'Proposal',
        lead_id: lead.id,
        expected_close_date: null,
      });
      await handleStatusChange('Opportunity');
      navigate('/deals');
    } catch (err) {
      setSnackbar({
        open: true,
        message: err?.response?.data?.message || err.message || 'Failed to convert to deal',
        severity: 'error',
      });
    }
  };

  const computeNextActions = (status) => {
    switch (status) {
      case 'New':
        return ['Qualified', 'Lost'];
      case 'Qualified':
        return ['Opportunity', 'Lost'];
      case 'Opportunity':
        return ['Won', 'Lost'];
      default:
        return [];
    }
  };

  if (loading || !lead) return <CircularProgress />;

  return (
    <Box>
      <Stack direction="row" justifyContent="space-between" alignItems="center" mb={2}>
        <Box>
          <Typography variant="h4">{lead.name}</Typography>
          <Typography color="text.secondary">{lead.company}</Typography>
          <Typography>{lead.email}</Typography>
          <Typography>{lead.phone}</Typography>
          <Stack direction="row" gap={1} mt={1}>
            <Chip
              label={lead.status}
              color={
                lead.status === 'Won'
                  ? 'success'
                  : lead.status === 'Lost'
                  ? 'error'
                  : lead.status === 'Opportunity'
                  ? 'warning'
                  : 'info'
              }
              size="medium"
              sx={{ fontSize: 14, px: 1.5, py: 0.5 }}
            />
            <Chip label={`Source: ${lead.source_name}`} />
          </Stack>
        </Box>
        <Stack direction="row" spacing={1} alignItems="center">
          {computeNextActions(lead.status).map((next) => (
            <Button key={next} variant="outlined" onClick={() => handleStatusChange(next)}>
              {next === 'Won' || next === 'Lost' ? next : `Mark ${next}`}
            </Button>
          ))}
          <Button variant="contained" startIcon={<AddIcon />} onClick={handleConvertToDeal}>
            Convert to Deal
          </Button>
        </Stack>
      </Stack>

      <Grid container spacing={3}>
        <Grid item xs={12} md={6}>
          <ActivityForm onSubmit={handleAddActivity} submitting={savingActivity} />
        </Grid>
        <Grid item xs={12} md={6}>
          <Typography variant="h6" mb={1}>
            Activity Timeline
          </Typography>
          <ActivityTimeline activities={lead.activities || []} />
        </Grid>
      </Grid>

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


import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import {
  Box,
  Button,
  Chip,
  CircularProgress,
  Grid,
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
    } catch (err) {
      // eslint-disable-next-line no-alert
      alert(err.message);
    } finally {
      setSavingActivity(false);
    }
  };

  const handleStatusChange = async (newStatus) => {
    await updateLeadStatus(id, { status: newStatus });
    loadLead();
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
      // eslint-disable-next-line no-alert
      alert(err.message);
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
            <Chip label={lead.status} color="primary" />
            <Chip label={`Source: ${lead.source_name}`} />
          </Stack>
        </Box>
        <Stack direction="row" spacing={1}>
          <Button variant="outlined" onClick={() => handleStatusChange('Qualified')}>
            Mark Qualified
          </Button>
          <Button variant="contained" startIcon={<AddIcon />} onClick={handleConvertToDeal}>
            Convert to Deal
          </Button>
        </Stack>
      </Stack>

      <Grid container spacing={3}>
        <Grid item xs={12} md={6}>
          <Typography variant="h6" mb={1}>
            Add Activity
          </Typography>
          <ActivityForm onSubmit={handleAddActivity} submitting={savingActivity} />
        </Grid>
        <Grid item xs={12} md={6}>
          <Typography variant="h6" mb={1}>
            Activity Timeline
          </Typography>
          <ActivityTimeline activities={lead.activities || []} />
        </Grid>
      </Grid>
    </Box>
  );
}


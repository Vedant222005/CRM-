import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { Box, CircularProgress, Typography } from '@mui/material';
import LeadForm from '../components/LeadForm';
import { fetchLead, updateLead } from '../api/leads';

export default function LeadEdit() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [lead, setLead] = useState(null);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    fetchLead(id)
      .then((res) => setLead(res.data))
      .finally(() => setLoading(false));
  }, [id]);

  const handleSubmit = async (payload) => {
    setSubmitting(true);
    try {
      await updateLead(id, payload);
      navigate(`/leads/${id}`);
    } catch (err) {
      // eslint-disable-next-line no-alert
      alert(err.message);
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) return <CircularProgress />;

  return (
    <Box sx={{ maxWidth: 800, mx: 'auto' }}>
      <Typography variant="h5" mb={3}>
        Edit Lead
      </Typography>
      <LeadForm initialValues={lead} onSubmit={handleSubmit} submitting={submitting} />
    </Box>
  );
}


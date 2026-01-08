import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Box, Typography } from '@mui/material';
import LeadForm from '../components/LeadForm';
import { createLead } from '../api/leads';

export default function LeadCreate() {
  const navigate = useNavigate();
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (payload) => {
    setSubmitting(true);
    try {
      const { data } = await createLead(payload);
      navigate(`/leads/${data.id}`);
    } catch (err) {
      // eslint-disable-next-line no-alert
      alert(err.message);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <Box sx={{ maxWidth: 800, mx: 'auto' }}>
      <Typography variant="h5" mb={3}>
        Create Lead
      </Typography>
      <LeadForm onSubmit={handleSubmit} submitting={submitting} />
    </Box>
  );
}


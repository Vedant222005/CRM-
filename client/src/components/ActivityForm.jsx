import { useState } from 'react';
import { Box, Button, MenuItem, Stack, TextField } from '@mui/material';

const TYPES = ['call', 'meeting', 'email', 'note'];

export default function ActivityForm({ onSubmit, submitting }) {
  const [form, setForm] = useState({
    type: 'note',
    subject: '',
    description: '',
    activity_date: new Date().toISOString().slice(0, 16),
  });

  const handleChange = (key, value) => setForm((prev) => ({ ...prev, [key]: value }));

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit(form);
  };

  return (
    <Box component="form" onSubmit={handleSubmit}>
      <Stack spacing={2}>
        <TextField
          select
          label="Type"
          value={form.type}
          onChange={(e) => handleChange('type', e.target.value)}
        >
          {TYPES.map((t) => (
            <MenuItem key={t} value={t}>
              {t}
            </MenuItem>
          ))}
        </TextField>
        <TextField
          label="Subject"
          value={form.subject}
          onChange={(e) => handleChange('subject', e.target.value)}
          required
        />
        <TextField
          label="Description"
          value={form.description}
          onChange={(e) => handleChange('description', e.target.value)}
          multiline
          rows={3}
        />
        <TextField
          label="Date"
          type="datetime-local"
          value={form.activity_date}
          onChange={(e) => handleChange('activity_date', e.target.value)}
          InputLabelProps={{ shrink: true }}
        />
        <Button type="submit" variant="contained" disabled={submitting}>
          {submitting ? 'Saving...' : 'Add Activity'}
        </Button>
      </Stack>
    </Box>
  );
}


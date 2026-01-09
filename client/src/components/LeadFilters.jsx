import { Box, Button, FormControl, InputLabel, MenuItem, Select, TextField } from '@mui/material';

export default function LeadFilters({
  status,
  source,
  search,
  statuses,
  sources,
  onChange,
}) {
  const handleClear = () => {
    onChange({ status: undefined, source: undefined, search: '' });
  };

  return (
    <Box
      display="flex"
      gap={2}
      flexWrap="wrap"
      mb={2}
      sx={{
        position: 'sticky',
        top: 0,
        zIndex: (theme) => theme.zIndex.appBar - 1,
        bgcolor: 'background.paper',
        py: 1,
      }}
    >
      <FormControl sx={{ minWidth: 160 }} size="small">
        <InputLabel>Status</InputLabel>
        <Select
          label="Status"
          value={status || ''}
          onChange={(e) => onChange({ status: e.target.value || undefined })}
        >
          <MenuItem value="">All</MenuItem>
          {statuses.map((s) => (
            <MenuItem key={s} value={s}>
              {s}
            </MenuItem>
          ))}
        </Select>
      </FormControl>

      <FormControl sx={{ minWidth: 160 }} size="small">
        <InputLabel>Source</InputLabel>
        <Select
          label="Source"
          value={source || ''}
          onChange={(e) => onChange({ source: e.target.value || undefined })}
        >
          <MenuItem value="">All</MenuItem>
          {sources.map((s) => (
            <MenuItem key={s.id} value={s.name}>
              {s.name}
            </MenuItem>
          ))}
        </Select>
      </FormControl>

      <TextField
        size="small"
        label="Search"
        value={search || ''}
        onChange={(e) => onChange({ search: e.target.value || undefined })}
      />

      <Button variant="text" size="small" onClick={handleClear}>
        Clear Filters
      </Button>
    </Box>
  );
}


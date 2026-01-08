import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';
import { AppBar, Box, Container, Toolbar, Typography, Button, Stack } from '@mui/material';
import LeadsList from './pages/LeadsList';
import LeadCreate from './pages/LeadCreate';
import LeadEdit from './pages/LeadEdit';
import LeadDetail from './pages/LeadDetail';
import DealsList from './pages/DealsList';

export default function App() {
  return (
    <BrowserRouter>
      <AppBar position="static">
        <Toolbar>
          <Typography variant="h6" sx={{ flexGrow: 1 }}>
            CRM Module
          </Typography>
          <Stack direction="row" spacing={1}>
            <Button color="inherit" component={Link} to="/leads">
              Leads
            </Button>
            <Button color="inherit" component={Link} to="/deals">
              Deals
            </Button>
          </Stack>
        </Toolbar>
      </AppBar>
      <Container sx={{ py: 4 }}>
        <Box>
          <Routes>
            <Route path="/" element={<LeadsList />} />
            <Route path="/leads" element={<LeadsList />} />
            <Route path="/leads/new" element={<LeadCreate />} />
            <Route path="/leads/:id/edit" element={<LeadEdit />} />
            <Route path="/leads/:id" element={<LeadDetail />} />
            <Route path="/deals" element={<DealsList />} />
          </Routes>
        </Box>
      </Container>
    </BrowserRouter>
  );
}


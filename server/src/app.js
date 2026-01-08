import express from 'express';
import cors from 'cors';
import morgan from 'morgan';
import authRoutes from './routes/authRoutes.js';
import leadSourcesRoutes from './routes/leadSourcesRoutes.js';
import leadsRoutes from './routes/leadsRoutes.js';
import contactsRoutes from './routes/contactsRoutes.js';
import dealsRoutes from './routes/dealsRoutes.js';
import activitiesRoutes from './routes/activitiesRoutes.js';
import { notFound, errorHandler } from './utils/errorHandler.js';

const app = express();

app.use(cors());
app.use(express.json());
app.use(morgan('dev'));

app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', module: 'crm' });
});

app.use('/api/auth', authRoutes);
app.use('/api/lead-sources', leadSourcesRoutes);
app.use('/api/leads', leadsRoutes);
app.use('/api/contacts', contactsRoutes);
app.use('/api/deals', dealsRoutes);
app.use('/api/activities', activitiesRoutes);

app.use(notFound);
app.use(errorHandler);

export default app;


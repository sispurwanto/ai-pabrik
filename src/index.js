import express from 'express';
import { handleAsk } from './controllers/askController.js';

const app = express();
app.use(express.json());

app.post('/ask', handleAsk);

app.listen(3000, () => console.log('Server running'));

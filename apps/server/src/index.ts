import express from 'express';
import { env } from './shared/config/env.js';
import type { Application } from 'express';

const app: Application = express();

app.get('/', (req, res) => {
  res.json({ message: 'done' });
});

app.listen(env.PORT, () => {
  console.log(`Server has started at port ${env.PORT}`);
});

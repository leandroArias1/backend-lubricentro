import express from 'express';
import cors from 'cors';

import productRoutes from './routes/products.routes.js';
import movementRoutes from './routes/movements.routes.js';

import { notFound } from './middlewares/notFound.js';
import { errorHandler } from './middlewares/errorHandler.js';

const app = express();

app.use(cors({
  origin: '*'
}));
app.use(express.json());

// Rutas
app.use('/api/products', productRoutes);
app.use('/api/movements', movementRoutes);

// Ruta base
app.get('/', (req, res) => {
  res.json({ message: 'API Lubricentro funcionando' });
});

// 404
app.use(notFound);

// Errores
app.use(errorHandler);

export default app;

import express from 'express';
import cors from 'cors';
import path from 'path';
import productRoutes from './modules/products/product.routes.js';
import { errorMiddleware } from './middlewares/error.middleware.js';

const app = express();

app.use(cors());
app.use(express.json());

// all routes
app.use('/products', productRoutes);

// robots.txt from file robots.txt
app.get('/robots.txt', (req, res) => {
  res.sendFile(path.join(process.cwd(), 'robots.txt'));
});

// global error handler (must be last)
app.use(errorMiddleware);

export default app;

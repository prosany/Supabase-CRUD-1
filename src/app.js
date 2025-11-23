import express from 'express';
import cors from 'cors';
import productRoutes from './modules/products/product.routes.js';
import { errorMiddleware } from './middlewares/error.middleware.js';

const app = express();

app.use(cors());
app.use(express.json());

// all routes
app.use('/products', productRoutes);

// global error handler (must be last)
app.use(errorMiddleware);

export default app;

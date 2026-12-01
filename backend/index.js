import dotenv from 'dotenv';
dotenv.config();
import express from 'express';
import mongoose from "./src/config/mongoose.js";
import cors from 'cors';
import cookieParser from 'cookie-parser';
import verifyUserJWT from './src/middlewares/verifyUserJWT.js';
import adminVerify from './src/middlewares/adminVerify.js';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { existsSync } from 'node:fs';

import cartRouter from "./src/routes/shop/cartRoute.js";
import userRouter from "./src/routes/shop/userRoute.js";
import productDetailsRouter from './src/routes/shop/productDetailsRoute.js';
import productRouter from "./src/routes/shop/productRoute.js";
import reviewRouter from './src/routes/shop/reviewRoute.js';

import adminProductDetailsRouter from "./src/routes/admin/productDetails.js";
import adminProductRouter from './src/routes/admin/product.js';
import adminBrandRouter from './src/routes/admin/brand.js';
import adminCategoryRouter from './src/routes/admin/category.js';
import adminCategoryTypicalDetails from "./src/routes/admin/categoryTypical.js";
import adminCustomerRouter from "./src/routes/admin/customer.js";
import adminrevenueRouter from "./src/routes/admin/revenue.js";
import adminStaffRouter from "./src/routes/admin/staff.js";
import adminOrderRouter from "./src/routes/admin/order.js";
import adminMetricsRouter from "./src/routes/admin/metrics.js";
import adminReviewRouter from "./src/routes/admin/review.js"

import orderRouter from "./src/routes/shop/orderRoute.js"

import utilsRouter from "./src/routes/utilsRoute.js";

import staffRouter from "./src/routes/staff/staffRoute.js";
const corsOptions = {
    origin: process.env.FRONTEND_BASE_URL || 'http://localhost:5173',
    credentials: true, 
    methods: ['GET', 'POST', 'PUT', 'DELETE'],
    allowedHeaders: ['Content-Type', 'Authorization'],
};

const app = express();
const api = express.Router();
api.get('/health', (req, res) => res.json({ status: 'ok', service: 'EEW API', database: mongoose.connection.readyState === 1 ? 'connected' : 'disconnected' }));
app.use(express.json());
app.use(cookieParser());
app.use(cors(corsOptions));
app.use('/api', api);

// Catalog metadata is public; management endpoints require an administrator.
api.use('/admin', (req, res, next) => {
    const publicReads = ['/categories/all', '/brands/all', '/products/top-sales'];
    if (req.method === 'GET' && publicReads.includes(req.path.replace(/\/$/, ''))) return next();
    verifyUserJWT(req, res, () => adminVerify(req, res, next));
});


api.use("/users", userRouter);
api.use("/products", productRouter);
api.use("/product-details", productDetailsRouter);
api.use("/reviews", reviewRouter);
api.use("/carts", cartRouter);
api.use("/orders",orderRouter);

api.use("/admin/product-details", adminProductDetailsRouter);
api.use("/admin/products", adminProductRouter);
api.use("/admin/brands", adminBrandRouter);
api.use("/admin/categories", adminCategoryRouter);
api.use("/admin/category-typicals", adminCategoryTypicalDetails);
api.use("/admin/customers", adminCustomerRouter);
api.use("/admin/revenues", adminrevenueRouter);
api.use("/admin/staffs", adminStaffRouter);
api.use("/admin/orders", adminOrderRouter);
api.use("/admin/metrics", adminMetricsRouter);
api.use("/admin/reviews", adminReviewRouter);

api.use("/utils", utilsRouter);
api.use("/staff", staffRouter);



api.use((req, res) => res.status(404).json({ message: 'API route not found' }));
const dist = fileURLToPath(new URL('../frontend/dist', import.meta.url));
if (existsSync(path.join(dist, 'index.html'))) {
    app.use(express.static(dist));
    app.get('*', (req, res) => res.sendFile(path.join(dist, 'index.html')));
}
app.listen(process.env.PORT || 5000, () => {
    console.log(`Server started on http://localhost:${process.env.PORT||5000}`);
});

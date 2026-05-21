import express, { Router } from 'express';
import {authRoutes} from '../app/auth/auth.routes.js';
import {vendorRoutes} from '../app/vendor/vendor.routes.js';
import {productRoutes} from '../app/product/product.routes.js';
import {orderRoutes} from '../app/order/order.routes.js';
import {uploadRoutes} from '../app/upload/upload.routes.js';

const router: Router = express.Router();

const moduleRoutes = [
    {
        path: '/auth',
        route: authRoutes
    },
    {
        path: '/vendor',
        route: vendorRoutes
    },
    {
        path: '/product',
        route: productRoutes
    },
    {
        path: '/order',
        route: orderRoutes
    },
    {
        path: '/upload',
        route: uploadRoutes
    },
];


moduleRoutes.forEach((route) => router.use(route.path, route.route));

export default router;
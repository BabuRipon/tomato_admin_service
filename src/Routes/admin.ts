import express from 'express';
import { isAdmin, isAuth } from '../middlewares/isAuth.js';
import { getPendingRestaurant, getPendingRider, verifyRestaurant, verifyRider } from '../controllers/admin.js';

const route = express.Router();

route.get('/admin/restaurant/pending', isAuth, isAdmin, getPendingRestaurant);
route.get('/admin/rider/pending', isAuth, isAdmin, getPendingRider);
route.patch('/verify/restaurant/:id', isAuth, isAdmin, verifyRestaurant);
route.patch('/verify/rider/:id', isAuth, isAdmin, verifyRider);

export default route;
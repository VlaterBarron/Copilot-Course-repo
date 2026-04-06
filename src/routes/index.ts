import express from "express";
import orderController from '../controllers/orderController.ts';

const router = express.Router();

router.post('/orders', orderController.createOrder);
router.put('/orders/:id/status', orderController.updateStatus);
router.post('/orders/:id/ship', orderController.shipOrder);

export default router;



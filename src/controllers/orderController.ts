import type { Request, Response } from 'express';
import { 
    createOrderService, 
    updateOrderStatusService, 
    shipOrderService 
} from '../services/orderService.ts';

const createOrder = (req:Request, res:Response) => {
  try {

    if (!req.body.items) {
      return res.status(400).json({ error: 'Items required' });
    }

    const order = createOrderService(req.body);
    res.json(order);

  } catch (err :any) {
    res.status(500).json({ error: err.message });
  }
};

const updateStatus = (req:Request, res:Response) => {

  try {
    const order = updateOrderStatusService(
      req.params.id,
      req.body.status
    );

    res.json(order);
  } catch (err :any) {
    res.status(500).json({ error: err.message });
  }
};

const shipOrder = async (req:Request, res:Response) => {
  try {
    const order = await shipOrderService(req.params.id);
    res.json(order);
  } catch (err :any) {
    res.status(500).json({ error: err.message });
  }
};

 export default {
  createOrder,
  updateStatus,
  shipOrder
};
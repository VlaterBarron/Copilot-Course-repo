const { v4: uuidv4 } = require('uuid');
import type { IOrder, Status } from '../models/order.models.ts';
import orders from '../models/orders.ts';

const createOrderService = (data: Omit<IOrder, 'id'>): IOrder => {
    const newOrder: IOrder = {
        id: uuidv4(),
        items: data.items,
        total: data.total,
        status: 'PENDING'
    };

    orders.push(newOrder);

    return newOrder;
};

const updateOrderStatusService = (id: string, newStatus: Status) => {
  const order = orders.find(o => o.id === id);

  if (!order) {
    throw new Error('Order not found');
  }

  order.status = newStatus;
  return order;
};

const shipOrderService = async (id: string) => {
  const order = orders.find(o => o.id === id);

  if (!order) {
    throw new Error('Order not found');
  }

  setTimeout(() => {
    order.status = 'SHIPPED';
  }, 100);

  return order;
};

export {
    createOrderService,
    updateOrderStatusService,
    shipOrderService
}







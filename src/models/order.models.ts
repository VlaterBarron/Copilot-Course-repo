interface IOrder {
    id: string;
    items: string[];
    total: number;
    status: Status;
}

type Status = 'PENDING' | 'COMPLETED' | 'CANCELLED' | 'SHIPPED';

export type {
    IOrder,
    Status
};
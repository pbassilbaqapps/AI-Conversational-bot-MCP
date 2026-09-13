export interface Order {
  id: string;
  customerId: string;
  status:
    | "pending"
    | "processing"
    | "shipped"
    | "delivered"
    | "cancelled";
  total: number;
  createdAt: string;
}

export interface CreateOrderInput {
  customerId: string;
  products: Array<{
    productId: string;
    quantity: number;
  }>;
}

class OrderService {
  async getOrder(orderId: string): Promise<Order | null> {
    // Replace this mock with your real REST API / DB call.
    return {
      id: orderId,
      customerId: "customer-123",
      status: "shipped",
      total: 179.99,
      createdAt: new Date().toISOString(),
    };
  }

  async getOrderStatus(
    orderId: string,
  ): Promise<Order["status"] | null> {
    const order = await this.getOrder(orderId);
    return order?.status ?? null;
  }

  async createOrder(input: CreateOrderInput): Promise<Order> {
    // Replace this mock with your real REST API / DB call.
    return {
      id: crypto.randomUUID(),
      customerId: input.customerId,
      status: "pending",
      total: 250,
      createdAt: new Date().toISOString(),
    };
  }
}

export const orderService = new OrderService();

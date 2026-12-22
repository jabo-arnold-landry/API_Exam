export interface OrderInterface {
  id: string;
  quantity: string;
  amount_to_pay: number;
  delivered: boolean;
  patient_who_ordered: {
    names: string;
    doctors_recommendation: string;
    room: {
      room_section: string;
      room_name: string;
    };
  };
}

export default interface IOrders {
  createOrder(orderDetails: Record<string, any>): Promise<any>;
  displayOrder(id: string): Promise<OrderInterface>;
  displayOrders(): Promise<Record<string, any>>;
  approveOrder(id: string): Promise<Record<string, any>>;
}

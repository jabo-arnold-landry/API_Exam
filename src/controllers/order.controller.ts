import { Request, Response } from "express";
import { orderServices } from "../services/order.services";

class OrderController {
  placeOrder(req: Request, res: Response) {
    const order = req.body;
    orderServices.processOrder(order);
    return res.status(201).json({
      status: "success",
      data: "You're order was placed, please wait while it is being processed!",
    });
  }
}
export const orderController = new OrderController();

import { orderModel } from "../model/userOrderModel.js"; 
export const newOrder = async (req, res) => {
  try {
    const {
      user,
      orderItems,
      shippingAddress,
      paymentMethod,
      itemsPrice,
      shippingPrice,
      totalPrice,
      isPaid,
      status
    } = req.body;

    const newOrderPlaced = await orderModel.create({
      user,
      orderItems,
      shippingAddress,
      paymentMethod,
      itemsPrice,
      shippingPrice,
      totalPrice,
      isPaid,
      status
    });

    res.status(201).json({
      success: true,
      message: "Order placed successfully",
      order: newOrderPlaced
    });
  } catch (error) {
    console.error("Error placing order:", error.message);
    res.status(500).json({
      success: false,
      message: "Failed to place order"
    });
  }
};

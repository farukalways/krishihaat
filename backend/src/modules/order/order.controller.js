const { OrderServices } = require("./order.service.js");

const sendError = (res, error, fallbackMessage) => {
  if (!error.statusCode) console.error(error);

  return res.status(error.statusCode ?? 500).json({
    success: false,
    message: error.statusCode ? error.message : fallbackMessage,
  });
};

const createOrder = async (req, res) => {
  try {
    const result = await OrderServices.createOrderInDB(req.body, req.user);

    return res.status(201).json({
      success: true,
      message: "Order created successfully",
      data: result,
    });
  } catch (error) {
    return sendError(res, error, "Failed to create order");
  }
};

const payOrder = async (req, res) => {
  try {
    const result = await OrderServices.payOrderInDB(
      req.params.orderId,
      req.user,
    );

    return res.status(200).json({
      success: true,
      message: "Payment successful",
      data: result,
    });
  } catch (error) {
    return sendError(res, error, "Payment failed");
  }
};

module.exports = {
  OrderControllers: {
    createOrder,
    payOrder,
  },
};

import { stripe } from "@/config/stripe";
import { CartModel } from "@/models/cart.model";
import { OrderModel } from "@/models/order.model";

export const checkoutService = async (userId: string) => {
  const cart = await CartModel.findOne({ userId }).exec();

  if (!cart) return null;

  const amount = cart.items.reduce((sum, i) => sum + i.price * i.quantity, 0);

  const paymentIntent = await stripe.paymentIntents.create({
    amount: Math.round(amount * 100),
    currency: "usd",
    metadata: {
      userId: userId.toString(),
      cartId: cart._id.toString(),
    },
    automatic_payment_methods: { enabled: true },
  });

  const order = await OrderModel.create({
    userId: userId,
    items: cart.items,
    totalAmount: amount,
    paymentStatus: "pending",
    paymentIntentId: paymentIntent.id,
  });

  return {
    clientSecret: paymentIntent.client_secret,
    orderId: order._id,
  };
};

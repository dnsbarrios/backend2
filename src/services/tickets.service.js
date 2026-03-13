import { TicketModel } from "../models/ticket.model.js";
import { CartModel } from "../models/cart.model.js";
import { ProductModel } from "../models/product.model.js";

export default class TicketsService {

  async purchaseCart(cartId, userEmail) {

    const cart = await CartModel.findById(cartId).populate("products.product");

    if (!cart) {
      throw new Error("Carrito no encontrado");
    }

    let totalAmount = 0;
    const productsNotPurchased = [];

    for (const item of cart.products) {

      const product = item.product;
      const quantity = item.quantity;

      if (product.stock >= quantity) {

        product.stock -= quantity;
        await product.save();

        totalAmount += product.price * quantity;

      } else {
        productsNotPurchased.push(product._id);
      }
    }

    const ticket = await TicketModel.create({
      code: Math.random().toString(36).substring(2, 10),
      amount: totalAmount,
      purchaser: userEmail,
    });

    cart.products = cart.products.filter(
      (item) => !productsNotPurchased.includes(item.product._id)
    );

    await cart.save();

    return {
      ticket,
      productsNotPurchased,
    };
  }
}
import mongoose from "mongoose";

const orderItemSchema = new mongoose.Schema({
  product: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Product",
    required: true,
  },
  title: { type: String, required: true },
  image: { type: String, default: "" },
  price: { type: Number, required: true, min: 0 },
  quantity: { type: Number, default: 1, min: 1 },
}, { _id: false });

const orderSchema = new mongoose.Schema({
  buyer: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Signup",
    required: true,
    index: true,
  },
  seller: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Signup",
    required: true,
    index: true,
  },
  items: {
    type: [orderItemSchema],
    validate: [(items) => items.length > 0, "An order must contain at least one item."],
  },
  totalAmount: { type: Number, required: true, min: 0 },
  buyerPhone: { type: String, required: true, trim: true },
  pickupLocation: { type: String, required: true, trim: true },
  paymentMethod: {
    type: String,
    enum: ["Cash on Pickup"],
    default: "Cash on Pickup",
  },
  paymentStatus: {
    type: String,
    enum: ["Unpaid", "Paid"],
    default: "Unpaid",
  },
  status: {
    type: String,
    enum: ["Pending", "Accepted", "Processing", "Ready for Pickup", "Completed", "Rejected", "Cancelled"],
    default: "Pending",
  },
}, { timestamps: true });

orderSchema.index({ buyer: 1, createdAt: -1 });
orderSchema.index({ seller: 1, createdAt: -1 });

const Order = mongoose.model("Order", orderSchema);

export default Order;

import { NextRequest, NextResponse } from "next/server";
import dbConnect from "@/lib/db";
import Order from "@/lib/models/Order";
import Product from "@/lib/models/Product";
import Cart from "@/lib/models/Cart";
import { auth } from "@/lib/auth";
import stripe from "@/lib/stripe";
import { sendOrderConfirmation } from "@/lib/email";

// GET /api/orders - get user's orders
export async function GET(req: NextRequest) {
  try {
    const session = await auth();
    if (!session) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    await dbConnect();

    const { searchParams } = new URL(req.url);
    const page = parseInt(searchParams.get("page") || "1");
    const limit = parseInt(searchParams.get("limit") || "10");
    const skip = (page - 1) * limit;

    const isAdmin = (session.user as any).role === "admin";
    const query = isAdmin ? {} : { user: session.user.id };

    // Admin can filter by status
    const status = searchParams.get("status");
    if (status && isAdmin) {
      (query as any).status = status;
    }

    const [orders, total] = await Promise.all([
      Order.find(query)
        .populate("user", "name email")
        .sort({ createdAt: -1 })
        .skip(skip)
        .limit(limit)
        .lean(),
      Order.countDocuments(query),
    ]);

    return NextResponse.json({
      orders,
      pagination: { page, limit, total, pages: Math.ceil(total / limit) },
    });
  } catch (error) {
    console.error("Error fetching orders:", error);
    return NextResponse.json(
      { error: "Failed to fetch orders" },
      { status: 500 }
    );
  }
}

// POST /api/orders - create order
export async function POST(req: NextRequest) {
  try {
    const session = await auth();
    if (!session) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    await dbConnect();

    const { items, shippingAddress, paymentIntentId } = await req.json();

    if (!items?.length || !shippingAddress || !paymentIntentId) {
      return NextResponse.json(
        { error: "Missing required fields" },
        { status: 400 }
      );
    }

    // Verify payment intent
    const paymentIntent = await stripe.paymentIntents.retrieve(paymentIntentId);
    if (paymentIntent.status !== "succeeded") {
      return NextResponse.json(
        { error: "Payment not completed" },
        { status: 400 }
      );
    }

    // Verify stock and calculate totals
    let subtotal = 0;
    const orderItems = [];

    for (const item of items) {
      const product = await Product.findById(item.productId);
      if (!product || product.stock < item.quantity) {
        return NextResponse.json(
          { error: `Insufficient stock for ${product?.name || "item"}` },
          { status: 400 }
        );
      }

      subtotal += product.price * item.quantity;
      orderItems.push({
        product: product._id,
        name: product.name,
        image: product.images[0] || "",
        price: product.price,
        quantity: item.quantity,
      });

      // Decrease stock
      product.stock -= item.quantity;
      await product.save();
    }

    const shippingCost = subtotal > 100 ? 0 : 9.99;
    const tax = subtotal * 0.08;
    const total = subtotal + shippingCost + tax;

    const order = await Order.create({
      user: session.user.id,
      items: orderItems,
      shippingAddress,
      paymentResult: {
        id: paymentIntent.id,
        status: paymentIntent.status,
        email: session.user.email || "",
      },
      subtotal,
      shippingCost,
      tax,
      total,
      isPaid: true,
      paidAt: new Date(),
      stripePaymentIntentId: paymentIntentId,
      status: "processing",
    });

    // Clear user's cart
    await Cart.findOneAndUpdate(
      { user: session.user.id },
      { items: [] }
    );

    // Send confirmation email
    if (session.user.email) {
      sendOrderConfirmation(session.user.email, (order as any).orderNumber, total);
    }

    return NextResponse.json(order, { status: 201 });
  } catch (error) {
    console.error("Error creating order:", error);
    return NextResponse.json(
      { error: "Failed to create order" },
      { status: 500 }
    );
  }
}

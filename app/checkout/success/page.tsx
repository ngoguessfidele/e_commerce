import Link from "next/link";
import { CheckCircle, Package, ArrowRight } from "lucide-react";

interface Props {
  searchParams: Promise<{ orderId?: string }>;
}

export default async function CheckoutSuccessPage({ searchParams }: Props) {
  const params = await searchParams;
  const orderId = params.orderId;

  return (
    <div className="max-w-2xl mx-auto px-4 py-16 text-center">
      <CheckCircle className="h-20 w-20 text-green-500 mx-auto mb-6" />
      <h1 className="text-3xl font-bold text-gray-900 mb-3">
        Order Confirmed!
      </h1>
      <p className="text-gray-600 text-lg mb-8">
        Thank you for your purchase. We&apos;ve sent a confirmation email with your
        order details.
      </p>

      {orderId && (
        <div className="bg-gray-50 border rounded-lg p-6 mb-8 inline-block">
          <p className="text-sm text-gray-500">Order ID</p>
          <p className="text-lg font-mono font-semibold text-gray-900">
            {orderId}
          </p>
        </div>
      )}

      <div className="flex flex-col sm:flex-row gap-4 justify-center">
        {orderId && (
          <Link
            href={`/dashboard/orders/${orderId}`}
            className="bg-indigo-600 text-white px-6 py-3 rounded-lg hover:bg-indigo-700 transition font-medium inline-flex items-center justify-center"
          >
            <Package className="h-5 w-5 mr-2" /> View Order
          </Link>
        )}
        <Link
          href="/products"
          className="border border-gray-300 text-gray-700 px-6 py-3 rounded-lg hover:bg-gray-50 transition font-medium inline-flex items-center justify-center"
        >
          Continue Shopping <ArrowRight className="ml-2 h-4 w-4" />
        </Link>
      </div>
    </div>
  );
}

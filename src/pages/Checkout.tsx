import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Check, Lock } from "lucide-react";
import { Layout } from "@/components/layout/Layout";
import { useApp } from "@/context/AppContext";
import { Input } from "@/components/ui/input";
import { convertPrice, formatPrice } from "@/lib/utils";
import { toast } from "sonner";

const Checkout = () => {
  const navigate = useNavigate();
  const { cart, cartTotal, cartItemCount, clearCart, isAuthenticated, user } = useApp();
  const [isProcessing, setIsProcessing] = useState(false);
  const [orderComplete, setOrderComplete] = useState(false);

  const [formData, setFormData] = useState({
    fullName: user?.name || "",
    address: "",
    city: "",
    state: "",
    zipCode: "",
    country: "United States",
  });

  if (!isAuthenticated) {
    return (
      <Layout>
        <div className="bg-white min-h-[60vh]">
          <div className="container py-16 text-center">
            <h1 className="text-2xl font-bold mb-4">Please Sign In</h1>
            <Link to="/login?redirect=/checkout" className="amazon-btn-primary px-8 py-2">
              Sign In
            </Link>
          </div>
        </div>
      </Layout>
    );
  }

  if (cart.length === 0 && !orderComplete) {
    return (
      <Layout>
        <div className="bg-white min-h-[60vh]">
          <div className="container py-16 text-center">
            <h1 className="text-2xl font-bold mb-4">Your Cart is Empty</h1>
            <Link to="/" className="amazon-btn-primary px-8 py-2">
              Continue Shopping
            </Link>
          </div>
        </div>
      </Layout>
    );
  }

  if (orderComplete) {
    return (
      <Layout>
        <div className="bg-white min-h-[60vh]">
          <div className="container py-16 text-center">
            <div className="w-20 h-20 bg-[#007600] rounded-full flex items-center justify-center mx-auto mb-6">
              <Check className="h-10 w-10 text-white" />
            </div>
            <h1 className="text-2xl font-bold text-[#007600] mb-2">Order placed, thanks!</h1>
            <p className="text-[#565959] mb-4">Confirmation will be sent to {user?.email}</p>
            <Link to="/" className="amazon-btn-primary px-8 py-2">
              Continue Shopping
            </Link>
          </div>
        </div>
      </Layout>
    );
  }

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsProcessing(true);
    await new Promise((resolve) => setTimeout(resolve, 2000));
    clearCart();
    setOrderComplete(true);
    setIsProcessing(false);
    toast.success("Order placed successfully!");
  };

  const cartTotalINR = convertPrice(cartTotal);
  const shippingINR = cartTotalINR >= 2900 ? 0 : 499;
  const taxINR = Math.round(cartTotalINR * 0.18); // 18% GST approx
  const totalINR = cartTotalINR + shippingINR + taxINR;

  return (
    <div className="min-h-screen bg-white">
      {/* Checkout Header */}
      <div className="bg-gradient-to-b from-[#f0f2f2] to-white border-b border-border py-3">
        <div className="container flex items-center justify-between">
          <Link to="/" className="text-2xl font-bold">
            amazon<span className="text-primary">.clone</span>
          </Link>
          <h1 className="text-[28px]">Checkout</h1>
          <Lock className="h-6 w-6 text-[#565959]" />
        </div>
      </div>

      <div className="container py-4">
        <form onSubmit={handleSubmit}>
          <div className="grid lg:grid-cols-3 gap-6">
            {/* Left Column - Forms */}
            <div className="lg:col-span-2 space-y-4">
              {/* Shipping Address */}
              <div className="border border-border rounded p-4">
                <h2 className="text-lg font-bold mb-4">1. Shipping address</h2>
                <div className="space-y-3">
                  <div>
                    <label className="text-sm font-bold block mb-1">Full name</label>
                    <Input
                      name="fullName"
                      value={formData.fullName}
                      onChange={handleInputChange}
                      required
                      className="border-[#888] focus:border-[#e77600] focus:ring-[#e77600]"
                    />
                  </div>
                  <div>
                    <label className="text-sm font-bold block mb-1">Address</label>
                    <Input
                      name="address"
                      value={formData.address}
                      onChange={handleInputChange}
                      required
                      placeholder="Street address or P.O. Box"
                      className="border-[#888] focus:border-[#e77600] focus:ring-[#e77600]"
                    />
                  </div>
                  <div className="grid grid-cols-3 gap-3">
                    <div>
                      <label className="text-sm font-bold block mb-1">City</label>
                      <Input
                        name="city"
                        value={formData.city}
                        onChange={handleInputChange}
                        required
                        className="border-[#888] focus:border-[#e77600] focus:ring-[#e77600]"
                      />
                    </div>
                    <div>
                      <label className="text-sm font-bold block mb-1">State</label>
                      <Input
                        name="state"
                        value={formData.state}
                        onChange={handleInputChange}
                        required
                        className="border-[#888] focus:border-[#e77600] focus:ring-[#e77600]"
                      />
                    </div>
                    <div>
                      <label className="text-sm font-bold block mb-1">ZIP Code</label>
                      <Input
                        name="zipCode"
                        value={formData.zipCode}
                        onChange={handleInputChange}
                        required
                        className="border-[#888] focus:border-[#e77600] focus:ring-[#e77600]"
                      />
                    </div>
                  </div>
                </div>
              </div>

              {/* Payment Method */}
              <div className="border border-border rounded p-4">
                <h2 className="text-lg font-bold mb-4">2. Payment method</h2>
                <div className="bg-[#f0f2f2] p-4 rounded border border-border">
                  <label className="flex items-center gap-2">
                    <input type="radio" name="payment" defaultChecked />
                    <span className="text-sm">Credit or Debit Card</span>
                  </label>
                  <div className="mt-3 pl-6">
                    <Input placeholder="Card number" className="mb-2 border-[#888]" />
                    <div className="grid grid-cols-2 gap-2">
                      <Input placeholder="MM/YY" className="border-[#888]" />
                      <Input placeholder="CVV" className="border-[#888]" />
                    </div>
                  </div>
                </div>
              </div>

              {/* Review Items */}
              <div className="border border-border rounded p-4">
                <h2 className="text-lg font-bold mb-4">3. Review items and shipping</h2>
                <div className="space-y-3">
                  {cart.map((item) => (
                    <div key={item.product.id} className="flex gap-4">
                      <img
                        src={item.product.image}
                        alt={item.product.title}
                        className="w-20 h-20 object-contain"
                      />
                      <div className="flex-1">
                        <p className="text-sm">{item.product.title}</p>
                        <p className="text-xs text-[#565959]">Qty: {item.quantity}</p>
                        <p className="text-sm font-bold">{formatPrice(item.product.price * item.quantity)}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Right Column - Order Summary */}
            <div className="lg:col-span-1">
              <div className="border border-border rounded p-4 sticky top-4">
                <button
                  type="submit"
                  disabled={isProcessing}
                  className="amazon-btn-primary w-full py-2 mb-4"
                >
                  {isProcessing ? "Processing..." : "Place your order"}
                </button>

                <p className="text-xs text-[#565959] mb-4">
                  By placing your order, you agree to Amazon Clone's privacy notice and conditions of use.
                </p>

                <h3 className="font-bold border-b border-border pb-2 mb-2">Order Summary</h3>

                <div className="text-sm space-y-1">
                  <div className="flex justify-between">
                    <span>Items ({cartItemCount}):</span>
                    <span>{formatPrice(cartTotal)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Shipping & handling:</span>
                    <span>{shippingINR === 0 ? "₹0.00" : `₹${shippingINR.toLocaleString("en-IN")}`}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Estimated tax:</span>
                    <span>{`₹${taxINR.toLocaleString("en-IN")}`}</span>
                  </div>
                </div>

                <div className="border-t border-border mt-3 pt-3">
                  <div className="flex justify-between font-bold text-lg text-[#b12704]">
                    <span>Order total:</span>
                    <span>{`₹${totalINR.toLocaleString("en-IN")}`}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
};

export default Checkout;

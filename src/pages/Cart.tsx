import { Link } from "react-router-dom";
import { ShoppingCart } from "lucide-react";
import { Layout } from "@/components/layout/Layout";
import { useApp } from "@/context/AppContext";
import { convertPrice, formatPrice } from "@/lib/utils";

const Cart = () => {
  const { cart, cartTotal, cartItemCount, updateQuantity, removeFromCart, isAuthenticated } = useApp();

  if (cart.length === 0) {
    return (
      <Layout>
        <div className="bg-background min-h-[60vh]">
          <div className="container py-8">
            <div className="bg-white p-8 rounded">
              <div className="flex items-center gap-6">
                <ShoppingCart className="h-40 w-40 text-muted-foreground/30" />
                <div>
                  <h1 className="text-2xl font-bold mb-2">Your Amazon Cart is empty</h1>
                  <p className="text-sm text-link hover:text-[#c45500] hover:underline cursor-pointer">
                    Shop today's deals
                  </p>
                  <Link to="/" className="inline-block mt-4 amazon-btn-primary px-6 py-2">
                    Continue Shopping
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </Layout>
    );
  }

  const cartTotalINR = convertPrice(cartTotal);
  const shippingINR = cartTotalINR >= 2900 ? 0 : 499;

  return (
    <Layout>
      <div className="bg-background min-h-screen">
        <div className="container py-4">
          <div className="grid lg:grid-cols-4 gap-4">
            {/* Cart Items */}
            <div className="lg:col-span-3">
              <div className="bg-white p-4">
                <h1 className="text-[28px] font-normal border-b border-border pb-2 mb-4">
                  Shopping Cart
                </h1>
                <p className="text-xs text-[#565959] text-right mb-2">Price</p>

                {cart.map((item, index) => (
                  <div key={item.product.id}>
                    <div className="flex gap-4 py-4">
                      {/* Checkbox */}
                      <input type="checkbox" defaultChecked className="h-4 w-4 mt-2" />

                      {/* Product Image */}
                      <Link to={`/product/${item.product.id}`} className="flex-shrink-0">
                        <img
                          src={item.product.image}
                          alt={item.product.title}
                          className="w-[180px] h-[180px] object-contain"
                        />
                      </Link>

                      {/* Product Details */}
                      <div className="flex-1">
                        <Link to={`/product/${item.product.id}`}>
                          <h3 className="text-lg text-[#0f1111] hover:text-[#c45500]">
                            {item.product.title}
                          </h3>
                        </Link>

                        <p className="text-xs text-[#007600] mt-1">In Stock</p>

                        <p className="text-xs text-[#565959] mt-1">
                          Eligible for FREE Shipping & FREE Returns
                        </p>

                        <div className="flex items-center gap-2 mt-2">
                          <select
                            value={item.quantity}
                            onChange={(e) => updateQuantity(item.product.id, parseInt(e.target.value))}
                            className="text-xs border border-[#888] rounded px-2 py-1 bg-[#f0f2f2]"
                          >
                            {[...Array(10)].map((_, i) => (
                              <option key={i + 1} value={i + 1}>Qty: {i + 1}</option>
                            ))}
                          </select>

                          <span className="text-[#ddd]">|</span>

                          <button
                            onClick={() => removeFromCart(item.product.id)}
                            className="text-xs text-link hover:text-[#c45500] hover:underline"
                          >
                            Delete
                          </button>

                          <span className="text-[#ddd]">|</span>

                          <button className="text-xs text-link hover:text-[#c45500] hover:underline">
                            Save for later
                          </button>
                        </div>
                      </div>

                      {/* Price */}
                      <div className="text-right">
                        <p className="text-lg font-bold text-[#0f1111]">
                          {formatPrice(item.product.price * item.quantity)}
                        </p>
                        {item.product.originalPrice && (
                          <p className="text-xs text-[#565959] line-through">
                            {formatPrice(item.product.originalPrice * item.quantity)}
                          </p>
                        )}
                      </div>
                    </div>
                    {index < cart.length - 1 && <div className="border-b border-border" />}
                  </div>
                ))}

                <div className="text-right pt-4 border-t border-border">
                  <p className="text-lg">
                    Subtotal ({cartItemCount} items):{" "}
                    <span className="font-bold">{formatPrice(cartTotal)}</span>
                  </p>
                </div>
              </div>
            </div>

            {/* Checkout Box */}
            <div className="lg:col-span-1">
              <div className="bg-white p-4 rounded">
                {shippingINR === 0 && (
                  <p className="text-sm text-[#007600] mb-2">
                    ✓ Your order qualifies for FREE Shipping.
                  </p>
                )}

                <p className="text-lg mb-4">
                  Subtotal ({cartItemCount} items):{" "}
                  <span className="font-bold">{formatPrice(cartTotal)}</span>
                </p>

                <label className="flex items-start gap-2 text-xs mb-4">
                  <input type="checkbox" className="mt-0.5" />
                  <span>This order contains a gift</span>
                </label>

                <Link
                  to={isAuthenticated ? "/checkout" : "/login?redirect=/checkout"}
                  className="amazon-btn-primary w-full py-2 text-center block"
                >
                  Proceed to checkout
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default Cart;

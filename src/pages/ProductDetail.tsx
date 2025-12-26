import { useParams, Link, useNavigate } from "react-router-dom";
import { Star, ShoppingCart, ChevronRight, Check, MapPin } from "lucide-react";
import { Layout } from "@/components/layout/Layout";
import { products } from "@/data/products";
import { useApp } from "@/context/AppContext";
import { convertPrice, formatPrice } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";

const ProductDetail = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { addToCart } = useApp();

  const product = products.find((p) => p.id === id);

  if (!product) {
    return (
      <Layout>
        <div className="container py-16 text-center">
          <h1 className="text-2xl font-bold mb-4">Product Not Found</h1>
          <Link to="/" className="amazon-link">Back to Home</Link>
        </div>
      </Layout>
    );
  }

  const handleAddToCart = () => {
    addToCart(product);
    toast.success("Added to Cart");
  };

  const handleBuyNow = () => {
    addToCart(product);
    navigate("/cart");
  };

  const discount = product.originalPrice
    ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
    : 0;

  const convertedPrice = convertPrice(product.price);
  const wholePart = Math.floor(convertedPrice);
  const decimalPart = "00";

  return (
    <Layout>
      <div className="bg-white">
        <div className="container py-4">
          {/* Breadcrumb */}
          <nav className="flex items-center gap-1 text-xs text-link mb-4">
            <Link to="/" className="hover:text-[#c45500] hover:underline">Home</Link>
            <ChevronRight className="h-3 w-3 text-[#565959]" />
            <Link to={`/?category=${encodeURIComponent(product.category)}`} className="hover:text-[#c45500] hover:underline">
              {product.category}
            </Link>
          </nav>

          {/* Product Content */}
          <div className="grid lg:grid-cols-12 gap-4">
            {/* Product Image */}
            <div className="lg:col-span-4">
              <div className="sticky top-24">
                <div className="aspect-square flex items-center justify-center p-8 border border-border rounded">
                  <img
                    src={product.image}
                    alt={product.title}
                    className="max-w-full max-h-full object-contain"
                  />
                </div>
              </div>
            </div>

            {/* Product Info */}
            <div className="lg:col-span-5">
              <h1 className="text-xl lg:text-2xl text-[#0f1111] mb-2">
                {product.title}
              </h1>

              {/* Brand/Visit Store */}
              <p className="text-sm text-link hover:text-[#c45500] hover:underline cursor-pointer mb-2">
                Visit the ShopHub Store
              </p>

              {/* Rating */}
              <div className="flex items-center gap-2 pb-2 border-b border-border mb-2">
                <span className="text-sm text-link">{product.rating.toFixed(1)}</span>
                <div className="flex">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      className={`h-4 w-4 ${i < Math.floor(product.rating)
                          ? "fill-rating text-rating"
                          : "fill-muted text-muted"
                        }`}
                    />
                  ))}
                </div>
                <span className="text-sm text-link hover:text-[#c45500] hover:underline cursor-pointer">
                  {product.reviewCount.toLocaleString()} ratings
                </span>
              </div>

              {/* Price Section */}
              <div className="mb-4">
                {discount > 0 && (
                  <div className="flex items-center gap-2 mb-1">
                    <span className="bg-[#cc0c39] text-white text-sm px-2 py-0.5 rounded-sm">
                      {discount}% off
                    </span>
                    <span className="text-[#cc0c39] text-sm font-medium">Limited time deal</span>
                  </div>
                )}
                <div className="flex items-start gap-1">
                  <span className="text-[#0f1111] text-sm relative top-1">₹</span>
                  <span className="text-[28px] text-[#0f1111]">{wholePart.toLocaleString("en-IN")}</span>
                  {/* <span className="text-[#0f1111] text-sm relative top-1">{decimalPart}</span> */}
                </div>
                {product.originalPrice && (
                  <p className="text-sm text-[#565959]">
                    List Price: <span className="line-through">{formatPrice(product.originalPrice)}</span>
                  </p>
                )}
              </div>

              {/* Prime */}
              <div className="flex items-center gap-2 mb-4">
                <span className="text-[#1a73e8] italic font-bold text-sm">Prime</span>
                <span className="text-sm text-[#565959]">FREE Returns</span>
              </div>

              <div className="border-t border-border pt-4">
                <h3 className="font-bold text-base mb-2">About this item</h3>
                <p className="text-sm text-[#0f1111] mb-3">{product.description}</p>

                {product.features && (
                  <ul className="space-y-1">
                    {product.features.map((feature, index) => (
                      <li key={index} className="flex items-start gap-2 text-sm">
                        <span className="text-[#0f1111]">•</span>
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            </div>

            {/* Buy Box */}
            <div className="lg:col-span-3">
              <div className="border border-border rounded-lg p-4">
                {/* Price */}
                <div className="flex items-start mb-2">
                  <span className="text-sm relative top-0.5">₹</span>
                  <span className="text-[18px] font-medium">{wholePart.toLocaleString("en-IN")}</span>
                  {/* <span className="text-sm relative top-0.5">{decimalPart}</span> */}
                </div>

                {/* Delivery */}
                <p className="text-sm text-[#565959] mb-1">
                  <span className="text-[#1a73e8] italic font-bold">Prime</span> FREE delivery
                </p>
                <p className="text-sm mb-2">
                  <span className="font-bold">FREE delivery</span>{" "}
                  <span className="font-bold">Tomorrow</span>
                </p>

                {/* Location */}
                <div className="flex items-center gap-1 text-xs text-link mb-4">
                  <MapPin className="h-3 w-3" />
                  <span className="hover:text-[#c45500] cursor-pointer">Deliver to United States</span>
                </div>

                {/* Stock */}
                <p className="text-lg text-[#007600] font-medium mb-4">
                  {product.inStock ? "In Stock" : "Out of Stock"}
                </p>

                {/* Quantity */}
                <div className="mb-3">
                  <select className="text-sm border border-[#888] rounded px-2 py-1 bg-[#f0f2f2]">
                    {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((n) => (
                      <option key={n} value={n}>Qty: {n}</option>
                    ))}
                  </select>
                </div>

                {/* Add to Cart */}
                <button
                  onClick={handleAddToCart}
                  disabled={!product.inStock}
                  className="amazon-btn-primary w-full py-2 mb-2"
                >
                  Add to Cart
                </button>

                {/* Buy Now */}
                <button
                  onClick={handleBuyNow}
                  disabled={!product.inStock}
                  className="w-full py-2 rounded-full text-sm font-medium"
                  style={{
                    background: "linear-gradient(to bottom, #ffb74d, #ff9800)",
                    border: "1px solid #e65100",
                  }}
                >
                  Buy Now
                </button>

                {/* Secure transaction */}
                <div className="mt-4 text-xs text-[#565959] space-y-1">
                  <div className="flex justify-between">
                    <span>Ships from</span>
                    <span className="text-[#0f1111]">Amazon.clone</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Sold by</span>
                    <span className="text-[#0f1111]">Amazon.clone</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default ProductDetail;

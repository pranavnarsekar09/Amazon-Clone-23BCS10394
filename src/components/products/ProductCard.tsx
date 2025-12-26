import { Link } from "react-router-dom";
import { Star } from "lucide-react";
import { Product } from "@/data/products";
import { useApp } from "@/context/AppContext";
import { convertPrice, formatPrice } from "@/lib/utils";
import { toast } from "sonner";

interface ProductCardProps {
  product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
  const { addToCart } = useApp();

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    addToCart(product);
    toast.success("Added to Cart");
  };

  const discount = product.originalPrice
    ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
    : 0;

  const convertedPrice = convertPrice(product.price);
  const wholePart = Math.floor(convertedPrice);
  const decimalPart = "00";

  return (
    <Link to={`/product/${product.id}`} className="block">
      <div className="amazon-card bg-white h-full flex flex-col">
        {/* Image Container */}
        <div className="relative aspect-square flex items-center justify-center p-4 bg-white">
          <img
            src={product.image}
            alt={product.title}
            className="max-w-full max-h-full object-contain"
          />
          {discount >= 15 && (
            <span className="absolute top-2 left-2 amazon-deal-badge">
              {discount}% off
            </span>
          )}
        </div>

        {/* Content */}
        <div className="flex flex-col flex-1 pt-2">
          {/* Title */}
          <h3 className="text-[#0f1111] text-sm line-clamp-2 hover:text-[#c45500] cursor-pointer">
            {product.title}
          </h3>

          {/* Rating */}
          <div className="flex items-center gap-1 mt-1">
            <div className="flex">
              {[...Array(5)].map((_, i) => (
                <Star
                  key={i}
                  className={`h-4 w-4 ${i < Math.floor(product.rating)
                      ? "fill-rating text-rating"
                      : i < product.rating
                        ? "fill-rating/50 text-rating"
                        : "fill-muted text-muted"
                    }`}
                />
              ))}
            </div>
            <span className="text-xs text-link hover:text-[#c45500] cursor-pointer">
              {product.reviewCount.toLocaleString()}
            </span>
          </div>

          {/* Bought count */}
          <p className="text-xs text-[#565959] mt-0.5">
            {Math.floor(product.reviewCount / 10)}+ bought in past month
          </p>

          {/* Price */}
          <div className="mt-1">
            <div className="flex items-start">
              <span className="amazon-price-symbol">₹</span>
              <span className="amazon-price font-medium">{wholePart.toLocaleString("en-IN")}</span>
              {/* <span className="amazon-price-decimal">{decimalPart}</span> */}
            </div>
            {product.originalPrice && (
              <div className="flex items-center gap-1 text-xs text-[#565959]">
                <span>List:</span>
                <span className="line-through">{product.originalPrice ? formatPrice(product.originalPrice) : ""}</span>
              </div>
            )}
          </div>

          {/* Prime badge */}
          <div className="mt-1 flex items-center gap-1">
            <span className="text-xs font-medium text-[#232f3e]">
              <span className="text-[#1a73e8] italic font-bold">Prime</span>
            </span>
            <span className="text-xs text-[#565959]">FREE Delivery</span>
          </div>

          {/* Add to Cart Button */}
          <button
            onClick={handleAddToCart}
            className="amazon-btn-primary mt-auto w-full text-center text-sm py-1.5"
          >
            Add to Cart
          </button>
        </div>
      </div>
    </Link>
  );
}

import { Link } from "react-router-dom";
import { Minus, Plus, Trash2 } from "lucide-react";
import { CartItem as CartItemType } from "@/context/AppContext";
import { useApp } from "@/context/AppContext";
import { formatPrice } from "@/lib/utils";
import { Button } from "@/components/ui/button";

interface CartItemProps {
  item: CartItemType;
}

export function CartItem({ item }: CartItemProps) {
  const { updateQuantity, removeFromCart } = useApp();
  const { product, quantity } = item;

  return (
    <div className="flex gap-4 p-4 bg-card rounded-lg border border-border animate-fade-in">
      {/* Product Image */}
      <Link to={`/product/${product.id}`} className="flex-shrink-0">
        <img
          src={product.image}
          alt={product.title}
          className="w-24 h-24 sm:w-32 sm:h-32 object-cover rounded-md"
        />
      </Link>

      {/* Product Details */}
      <div className="flex-1 min-w-0">
        <Link to={`/product/${product.id}`}>
          <h3 className="font-medium text-card-foreground hover:text-primary transition-colors line-clamp-2">
            {product.title}
          </h3>
        </Link>

        {product.inStock ? (
          <p className="text-sm text-success mt-1">In Stock</p>
        ) : (
          <p className="text-sm text-destructive mt-1">Out of Stock</p>
        )}

        {/* Quantity Controls */}
        <div className="flex items-center gap-4 mt-3">
          <div className="flex items-center border border-border rounded">
            <Button
              variant="ghost"
              size="icon"
              className="h-8 w-8 rounded-r-none"
              onClick={() => updateQuantity(product.id, quantity - 1)}
            >
              <Minus className="h-4 w-4" />
            </Button>
            <span className="w-10 text-center font-medium">{quantity}</span>
            <Button
              variant="ghost"
              size="icon"
              className="h-8 w-8 rounded-l-none"
              onClick={() => updateQuantity(product.id, quantity + 1)}
            >
              <Plus className="h-4 w-4" />
            </Button>
          </div>

          <Button
            variant="ghost"
            size="sm"
            className="text-destructive hover:text-destructive hover:bg-destructive/10"
            onClick={() => removeFromCart(product.id)}
          >
            <Trash2 className="h-4 w-4 mr-1" />
            Remove
          </Button>
        </div>
      </div>

      {/* Price */}
      <div className="text-right">
        <p className="font-bold text-lg text-foreground">
          {formatPrice(product.price * quantity)}
        </p>
        {quantity > 1 && (
          <p className="text-sm text-muted-foreground">
            {formatPrice(product.price)} each
          </p>
        )}
      </div>
    </div>
  );
}

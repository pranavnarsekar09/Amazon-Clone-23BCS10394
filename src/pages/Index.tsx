import { useState, useMemo, useEffect } from "react";
import { useSearchParams } from "react-router-dom";
import { ChevronDown, ChevronRight } from "lucide-react";
import { Layout } from "@/components/layout/Layout";
import { ProductGrid } from "@/components/products/ProductGrid";
import { products, categories } from "@/data/products";

type SortOption = "featured" | "price-low" | "price-high" | "rating" | "newest";

const sortLabels: Record<SortOption, string> = {
  featured: "Featured",
  "price-low": "Price: Low to High",
  "price-high": "Price: High to Low",
  rating: "Avg. Customer Review",
  newest: "Newest Arrivals",
};

const Index = () => {
  const [searchParams] = useSearchParams();
  const searchQuery = searchParams.get("search") || "";
  const categoryParam = searchParams.get("category") || "All";

  const [selectedCategory, setSelectedCategory] = useState(categoryParam);
  const [priceRange, setPriceRange] = useState<[number, number]>([0, 500]);
  const [minRating, setMinRating] = useState(0);
  const [sortBy, setSortBy] = useState<SortOption>("featured");
  const [primeOnly, setPrimeOnly] = useState(false);

  useEffect(() => {
    setSelectedCategory(categoryParam);
  }, [categoryParam]);

  const filteredProducts = useMemo(() => {
    let result = products.filter((product) => {
      if (selectedCategory !== "All" && product.category !== selectedCategory) {
        return false;
      }
      if (searchQuery) {
        const query = searchQuery.toLowerCase();
        if (
          !product.title.toLowerCase().includes(query) &&
          !product.description.toLowerCase().includes(query)
        ) {
          return false;
        }
      }
      if (product.price < priceRange[0] || product.price > priceRange[1]) {
        return false;
      }
      if (product.rating < minRating) {
        return false;
      }
      return true;
    });

    switch (sortBy) {
      case "price-low":
        result.sort((a, b) => a.price - b.price);
        break;
      case "price-high":
        result.sort((a, b) => b.price - a.price);
        break;
      case "rating":
        result.sort((a, b) => b.rating - a.rating);
        break;
      case "newest":
        result.sort((a, b) => parseInt(b.id) - parseInt(a.id));
        break;
    }

    return result;
  }, [selectedCategory, searchQuery, priceRange, minRating, sortBy]);

  return (
    <Layout>
      <div className="flex">
        {/* Left Sidebar - Amazon Style Filters */}
        <aside className="hidden lg:block w-56 flex-shrink-0 bg-white p-4 border-r border-border">
          {/* Department */}
          <div className="mb-4">
            <h3 className="font-bold text-sm mb-2">Department</h3>
            <ul className="text-sm space-y-1">
              {categories.map((cat) => (
                <li key={cat}>
                  <button
                    onClick={() => setSelectedCategory(cat)}
                    className={`flex items-center gap-1 hover:text-[#c45500] ${
                      selectedCategory === cat ? "font-bold" : ""
                    }`}
                  >
                    {selectedCategory === cat && <ChevronRight className="h-3 w-3" />}
                    {cat}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Customer Review */}
          <div className="mb-4">
            <h3 className="font-bold text-sm mb-2">Customer Review</h3>
            <div className="space-y-1">
              {[4, 3, 2, 1].map((rating) => (
                <button
                  key={rating}
                  onClick={() => setMinRating(rating)}
                  className={`flex items-center gap-1 text-sm hover:text-[#c45500] ${
                    minRating === rating ? "font-bold" : ""
                  }`}
                >
                  <div className="flex">
                    {[...Array(5)].map((_, i) => (
                      <span
                        key={i}
                        className={i < rating ? "text-rating" : "text-muted-foreground"}
                      >
                        ★
                      </span>
                    ))}
                  </div>
                  <span className="text-xs">& Up</span>
                </button>
              ))}
            </div>
          </div>

          {/* Price */}
          <div className="mb-4">
            <h3 className="font-bold text-sm mb-2">Price</h3>
            <ul className="text-sm space-y-1">
              {[
                { label: "Under $25", range: [0, 25] },
                { label: "$25 to $50", range: [25, 50] },
                { label: "$50 to $100", range: [50, 100] },
                { label: "$100 to $200", range: [100, 200] },
                { label: "$200 & Above", range: [200, 500] },
              ].map((item) => (
                <li key={item.label}>
                  <button
                    onClick={() => setPriceRange(item.range as [number, number])}
                    className="hover:text-[#c45500]"
                  >
                    {item.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Deals */}
          <div className="mb-4">
            <h3 className="font-bold text-sm mb-2">Deals & Discounts</h3>
            <ul className="text-sm space-y-1">
              <li>
                <button className="hover:text-[#c45500]">All Discounts</button>
              </li>
              <li>
                <button className="hover:text-[#c45500]">Today's Deals</button>
              </li>
            </ul>
          </div>
        </aside>

        {/* Main Content */}
        <div className="flex-1 p-4">
          {/* Results Header */}
          <div className="flex flex-wrap items-center justify-between mb-4 pb-2 border-b border-border">
            <div>
              <p className="text-sm text-[#565959]">
                {searchQuery && (
                  <span>
                    Results for{" "}
                    <span className="text-[#c45500] font-medium">"{searchQuery}"</span>
                  </span>
                )}
              </p>
              <p className="text-xs text-[#565959]">
                1-{filteredProducts.length} of {filteredProducts.length} results
              </p>
            </div>

            {/* Sort Dropdown */}
            <div className="flex items-center gap-2">
              <label className="text-sm text-[#565959]">Sort by:</label>
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as SortOption)}
                className="text-sm border border-[#888] rounded px-2 py-1 bg-[#f0f2f2] hover:bg-[#e3e6e6]"
              >
                {(Object.keys(sortLabels) as SortOption[]).map((option) => (
                  <option key={option} value={option}>
                    {sortLabels[option]}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Product Grid */}
          <ProductGrid products={filteredProducts} />
        </div>
      </div>
    </Layout>
  );
};

export default Index;

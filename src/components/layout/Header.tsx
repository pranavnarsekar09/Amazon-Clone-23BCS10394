import { Link, useNavigate } from "react-router-dom";
import { Search, ShoppingCart, MapPin, Menu, ChevronDown } from "lucide-react";
import { useState } from "react";
import { useApp } from "@/context/AppContext";
import { Input } from "@/components/ui/input";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { categories } from "@/data/products";

export function Header() {
  const { user, isAuthenticated, logout, cartItemCount } = useApp();
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const navigate = useNavigate();

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    const params = new URLSearchParams();
    if (searchQuery.trim()) params.set("search", searchQuery.trim());
    if (selectedCategory !== "All") params.set("category", selectedCategory);
    navigate(`/?${params.toString()}`);
  };

  return (
    <header className="sticky top-0 z-50">
      {/* Main Header - Amazon Dark Navy */}
      <div className="bg-[#131921] text-white">
        <div className="container flex items-center gap-2 py-2 px-2 lg:px-4">
          {/* Logo */}
          <Link to="/" className="flex-shrink-0 header-nav-item flex items-center">
            <span className="text-xl font-bold">
              amazon<span className="text-primary">.clone</span>
            </span>
          </Link>

          {/* Deliver to - Hidden on mobile */}
          <div className="hidden lg:flex header-nav-item items-center gap-1 text-xs cursor-pointer">
            <MapPin className="h-4 w-4 text-white" />
            <div>
              <p className="text-[#ccc] text-[11px]">Deliver to</p>
              <p className="font-bold text-sm">United States</p>
            </div>
          </div>

          {/* Search Bar */}
          <form onSubmit={handleSearch} className="flex-1 flex max-w-3xl mx-2">
            <select
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
              className="hidden md:block bg-[#f3f3f3] text-[#555] text-xs px-2 py-2 rounded-l border-0 focus:ring-0 focus:outline-none"
              style={{ minWidth: "60px" }}
            >
              {categories.map((cat) => (
                <option key={cat} value={cat}>{cat}</option>
              ))}
            </select>
            <Input
              type="text"
              placeholder="Search Amazon Clone"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="flex-1 h-10 rounded-none border-0 text-black focus-visible:ring-0 focus-visible:ring-offset-0 text-base"
            />
            <button
              type="submit"
              className="bg-[#febd69] hover:bg-[#f3a847] px-3 rounded-r flex items-center justify-center"
            >
              <Search className="h-5 w-5 text-[#131921]" />
            </button>
          </form>

          {/* Right Side */}
          <div className="flex items-center">
            {/* Account */}
            {/* Account */}
            <div className="hidden sm:block relative group">
              <Link to="/login" className="header-nav-item block pb-2">
                <div className="text-xs">
                  <p className="text-[#ccc] text-[11px]">
                    Hello, {isAuthenticated ? user?.name?.split(" ")[0] : "sign in"}
                  </p>
                  <p className="font-bold text-sm flex items-center">
                    Account & Lists <ChevronDown className="h-3 w-3 ml-0.5" />
                  </p>
                </div>
              </Link>

              {/* Dropdown */}
              <div className="hidden group-hover:block absolute top-[100%] right-[-70px] w-64 bg-white text-black shadow-lg rounded z-50 p-3 border border-[#ddd] animate-in fade-in zoom-in-95 duration-100 origin-top-right cursor-auto before:content-[''] before:absolute before:-top-2 before:right-20 before:border-8 before:border-transparent before:border-b-white">
                {!isAuthenticated ? (
                  <div className="text-center pb-3 border-b border-[#eee]">
                    <Link to="/login" className="amazon-btn-primary block w-full py-1.5 mb-1 text-sm">
                      Sign In
                    </Link>
                    <p className="text-[11px] text-[#555]">
                      New customer? <Link to="/login?signup=true" className="text-link hover:underline">Start here.</Link>
                    </p>
                  </div>
                ) : (
                  <div className="text-center pb-3 border-b border-[#eee]">
                    <p className="text-sm font-bold mb-2">Hello, {user?.name}</p>
                    <button onClick={() => { logout(); navigate("/"); }} className="amazon-btn-primary w-full py-1.5 text-sm">
                      Sign Out
                    </button>
                  </div>
                )}

                <div className="grid grid-cols-2 gap-4 mt-3 text-sm">
                  <div>
                    <h4 className="font-bold mb-1">Your Lists</h4>
                    <ul className="space-y-1 text-xs text-[#555]">
                      <li className="hover:text-[#c45500] hover:underline cursor-pointer">Create a List</li>
                      <li className="hover:text-[#c45500] hover:underline cursor-pointer">Find a List or Registry</li>
                    </ul>
                  </div>
                  <div>
                    <h4 className="font-bold mb-1">Your Account</h4>
                    <ul className="space-y-1 text-xs text-[#555]">
                      <Link to="/cart" className="block hover:text-[#c45500] hover:underline">Your Orders</Link>
                      <li className="hover:text-[#c45500] hover:underline cursor-pointer">Your Recommendations</li>
                      <li className="hover:text-[#c45500] hover:underline cursor-pointer">Your Prime Membership</li>
                      {isAuthenticated && (
                        <li onClick={() => { logout(); navigate("/"); }} className="hover:text-[#c45500] hover:underline cursor-pointer mt-2 pt-2 border-t border-[#eee]">Sign Out</li>
                      )}
                    </ul>
                  </div>
                </div>
              </div>
            </div>

            {/* Returns & Orders */}
            <Link to="/checkout" className="hidden md:block header-nav-item">
              <div className="text-xs">
                <p className="text-[#ccc] text-[11px]">Returns</p>
                <p className="font-bold text-sm">& Orders</p>
              </div>
            </Link>

            {/* Cart */}
            <Link to="/cart" className="header-nav-item flex items-end gap-1">
              <div className="relative">
                <ShoppingCart className="h-8 w-8" />
                <span className="absolute -top-1 left-1/2 -translate-x-1/2 text-primary font-bold text-base">
                  {cartItemCount}
                </span>
              </div>
              <span className="hidden sm:inline font-bold text-sm pb-0.5">Cart</span>
            </Link>
          </div>
        </div>
      </div>

      {/* Secondary Nav - Slightly Lighter */}
      <div className="bg-[#232f3e] text-white text-sm">
        <div className="container flex items-center gap-1 py-1 px-2 lg:px-4 overflow-x-auto">
          {/* All Menu */}
          <Sheet>
            <SheetTrigger asChild>
              <button className="header-nav-item flex items-center gap-1 font-bold whitespace-nowrap">
                <Menu className="h-5 w-5" />
                All
              </button>
            </SheetTrigger>
            <SheetContent side="left" className="w-80 bg-white p-0">
              <div className="bg-[#232f3e] text-white p-4">
                <p className="text-lg font-bold">Hello, {isAuthenticated ? user?.name : "sign in"}</p>
              </div>
              <nav className="p-4">
                <p className="font-bold text-lg mb-3">Shop By Department</p>
                {categories.slice(1).map((cat) => (
                  <Link
                    key={cat}
                    to={`/?category=${encodeURIComponent(cat)}`}
                    className="block py-2 hover:bg-muted px-2 rounded"
                  >
                    {cat}
                  </Link>
                ))}
                <div className="border-t my-4" />
                <p className="font-bold text-lg mb-3">Help & Settings</p>
                {isAuthenticated ? (
                  <button onClick={logout} className="block py-2 hover:bg-muted px-2 rounded w-full text-left">
                    Sign Out
                  </button>
                ) : (
                  <Link to="/login" className="block py-2 hover:bg-muted px-2 rounded">
                    Sign In
                  </Link>
                )}
              </nav>
            </SheetContent>
          </Sheet>

          {/* Category Links */}
          <Link to="/" className="header-nav-item whitespace-nowrap">Today's Deals</Link>
          <Link to="/?category=Electronics" className="header-nav-item whitespace-nowrap hidden sm:block">Electronics</Link>
          <Link to="/?category=Clothing" className="header-nav-item whitespace-nowrap hidden sm:block">Fashion</Link>
          <Link to="/?category=Home+%26+Kitchen" className="header-nav-item whitespace-nowrap hidden md:block">Home & Kitchen</Link>
          <Link to="/?category=Books" className="header-nav-item whitespace-nowrap hidden md:block">Books</Link>
          <Link to="/?category=Beauty" className="header-nav-item whitespace-nowrap hidden lg:block">Beauty</Link>
          <Link to="/?category=Sports" className="header-nav-item whitespace-nowrap hidden lg:block">Sports</Link>
          <Link to="/cart" className="header-nav-item whitespace-nowrap hidden xl:block">Customer Service</Link>
        </div>
      </div>
    </header>
  );
}

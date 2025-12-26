import { Link } from "react-router-dom";

export function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="mt-auto">
      {/* Back to top */}
      <button
        onClick={scrollToTop}
        className="w-full bg-[#37475a] hover:bg-[#485769] text-white py-4 text-sm"
      >
        Back to top
      </button>

      {/* Main Footer Links */}
      <div className="bg-[#232f3e] text-white py-10">
        <div className="container">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 max-w-4xl mx-auto">
            <div>
              <h3 className="font-bold text-base mb-3">Get to Know Us</h3>
              <ul className="space-y-2 text-sm text-[#ddd]">
                <li><Link to="/" className="hover:underline">Careers</Link></li>
                <li><Link to="/" className="hover:underline">Blog</Link></li>
                <li><Link to="/" className="hover:underline">About Amazon</Link></li>
                <li><Link to="/" className="hover:underline">Investor Relations</Link></li>
              </ul>
            </div>
            <div>
              <h3 className="font-bold text-base mb-3">Make Money with Us</h3>
              <ul className="space-y-2 text-sm text-[#ddd]">
                <li><Link to="/" className="hover:underline">Sell products on Amazon</Link></li>
                <li><Link to="/" className="hover:underline">Become an Affiliate</Link></li>
                <li><Link to="/" className="hover:underline">Advertise Your Products</Link></li>
                <li><Link to="/" className="hover:underline">Self-Publish with Us</Link></li>
              </ul>
            </div>
            <div>
              <h3 className="font-bold text-base mb-3">Amazon Payment Products</h3>
              <ul className="space-y-2 text-sm text-[#ddd]">
                <li><Link to="/" className="hover:underline">Amazon Business Card</Link></li>
                <li><Link to="/" className="hover:underline">Shop with Points</Link></li>
                <li><Link to="/" className="hover:underline">Reload Your Balance</Link></li>
                <li><Link to="/" className="hover:underline">Amazon Currency Converter</Link></li>
              </ul>
            </div>
            <div>
              <h3 className="font-bold text-base mb-3">Let Us Help You</h3>
              <ul className="space-y-2 text-sm text-[#ddd]">
                <li><Link to="/" className="hover:underline">Amazon and COVID-19</Link></li>
                <li><Link to="/" className="hover:underline">Your Account</Link></li>
                <li><Link to="/cart" className="hover:underline">Your Orders</Link></li>
                <li><Link to="/" className="hover:underline">Shipping Rates & Policies</Link></li>
              </ul>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Footer */}
      <div className="bg-[#131a22] text-[#ddd] py-6">
        <div className="container text-center">
          <Link to="/" className="text-xl font-bold mb-4 inline-block">
            amazon<span className="text-primary">.clone</span>
          </Link>
          <p className="text-xs">
            © 1996-{new Date().getFullYear()}, Amazon.clone, Inc. or its affiliates
          </p>
        </div>
      </div>
    </footer>
  );
}

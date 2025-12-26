import { useState, useEffect } from "react";
import { Link, useNavigate, useSearchParams } from "react-router-dom";
import { useApp } from "@/context/AppContext";
import { Input } from "@/components/ui/input";
import { toast } from "sonner";

const Login = () => {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const redirect = searchParams.get("redirect") || "/";
  const { login, signup, isAuthenticated } = useApp();

  const [isSignUp, setIsSignUp] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
  });
  const [errors, setErrors] = useState<Record<string, string>>({});

  useEffect(() => {
    if (isAuthenticated) {
      navigate(redirect);
    }
  }, [isAuthenticated, navigate, redirect]);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: "" }));
    }
  };

  const validateForm = () => {
    const newErrors: Record<string, string> = {};
    if (isSignUp && !formData.name.trim()) newErrors.name = "Enter your name";
    if (!formData.email.trim()) newErrors.email = "Enter your email";
    else if (!/\S+@\S+\.\S+/.test(formData.email)) newErrors.email = "Enter a valid email";
    if (!formData.password) newErrors.password = "Enter your password";
    else if (formData.password.length < 6) newErrors.password = "Minimum 6 characters required";
    if (isSignUp && formData.password !== formData.confirmPassword) {
      newErrors.confirmPassword = "Passwords must match";
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateForm()) return;
    setIsLoading(true);

    try {
      let success: boolean;
      if (isSignUp) {
        success = await signup(formData.name, formData.email, formData.password);
        if (success) toast.success("Account created!");
      } else {
        success = await login(formData.email, formData.password);
        if (success) toast.success("Welcome back!");
      }
      if (success) navigate(redirect);
    } catch (error) {
      toast.error("Something went wrong");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-white">
      {/* Logo Header */}
      <div className="text-center py-4 border-b border-border">
        <Link to="/" className="text-3xl font-bold">
          amazon<span className="text-primary">.clone</span>
        </Link>
      </div>

      <div className="max-w-[350px] mx-auto py-6 px-4">
        <div className="border border-[#ddd] rounded p-5">
          <h1 className="text-[28px] font-normal mb-4">
            {isSignUp ? "Create account" : "Sign in"}
          </h1>

          <form onSubmit={handleSubmit}>
            {isSignUp && (
              <div className="mb-3">
                <label className="text-sm font-bold block mb-1">Your name</label>
                <Input
                  name="name"
                  value={formData.name}
                  onChange={handleInputChange}
                  placeholder="First and last name"
                  className={`border-[#888] focus:border-[#e77600] focus:ring-[#e77600] ${
                    errors.name ? "border-[#c40000]" : ""
                  }`}
                />
                {errors.name && <p className="text-xs text-[#c40000] mt-1">{errors.name}</p>}
              </div>
            )}

            <div className="mb-3">
              <label className="text-sm font-bold block mb-1">
                {isSignUp ? "Email" : "Email or mobile phone number"}
              </label>
              <Input
                name="email"
                type="email"
                value={formData.email}
                onChange={handleInputChange}
                className={`border-[#888] focus:border-[#e77600] focus:ring-[#e77600] ${
                  errors.email ? "border-[#c40000]" : ""
                }`}
              />
              {errors.email && <p className="text-xs text-[#c40000] mt-1">{errors.email}</p>}
            </div>

            <div className="mb-3">
              <label className="text-sm font-bold block mb-1">Password</label>
              <Input
                name="password"
                type="password"
                value={formData.password}
                onChange={handleInputChange}
                placeholder={isSignUp ? "At least 6 characters" : ""}
                className={`border-[#888] focus:border-[#e77600] focus:ring-[#e77600] ${
                  errors.password ? "border-[#c40000]" : ""
                }`}
              />
              {errors.password && <p className="text-xs text-[#c40000] mt-1">{errors.password}</p>}
              {isSignUp && (
                <p className="text-xs text-[#2b2b2b] mt-1 flex items-center gap-1">
                  <span className="text-[#2b8fd8]">ⓘ</span> Passwords must be at least 6 characters.
                </p>
              )}
            </div>

            {isSignUp && (
              <div className="mb-4">
                <label className="text-sm font-bold block mb-1">Re-enter password</label>
                <Input
                  name="confirmPassword"
                  type="password"
                  value={formData.confirmPassword}
                  onChange={handleInputChange}
                  className={`border-[#888] focus:border-[#e77600] focus:ring-[#e77600] ${
                    errors.confirmPassword ? "border-[#c40000]" : ""
                  }`}
                />
                {errors.confirmPassword && (
                  <p className="text-xs text-[#c40000] mt-1">{errors.confirmPassword}</p>
                )}
              </div>
            )}

            <button
              type="submit"
              disabled={isLoading}
              className="amazon-btn-primary w-full py-2"
            >
              {isLoading ? "Please wait..." : isSignUp ? "Create your Amazon account" : "Sign in"}
            </button>
          </form>

          {!isSignUp && (
            <p className="text-xs text-[#2b2b2b] mt-4">
              By continuing, you agree to Amazon Clone's{" "}
              <span className="text-link hover:text-[#c45500] hover:underline cursor-pointer">
                Conditions of Use
              </span>{" "}
              and{" "}
              <span className="text-link hover:text-[#c45500] hover:underline cursor-pointer">
                Privacy Notice
              </span>
              .
            </p>
          )}
        </div>

        {/* Divider */}
        <div className="flex items-center gap-2 my-4">
          <div className="flex-1 h-px bg-[#e7e7e7]" />
          <span className="text-xs text-[#767676]">
            {isSignUp ? "Already have an account?" : "New to Amazon?"}
          </span>
          <div className="flex-1 h-px bg-[#e7e7e7]" />
        </div>

        <button
          onClick={() => {
            setIsSignUp(!isSignUp);
            setErrors({});
          }}
          className="w-full py-2 text-sm border border-[#adb1b8] rounded bg-gradient-to-b from-[#f7f8fa] to-[#e7e9ec] hover:bg-gradient-to-b hover:from-[#e7e9ec] hover:to-[#d9dce0]"
        >
          {isSignUp ? "Sign in" : "Create your Amazon account"}
        </button>
      </div>

      {/* Footer */}
      <div className="border-t border-border mt-8 pt-4 pb-8 text-center text-xs text-[#555]">
        <div className="flex justify-center gap-4 mb-2">
          <span className="text-link hover:text-[#c45500] hover:underline cursor-pointer">
            Conditions of Use
          </span>
          <span className="text-link hover:text-[#c45500] hover:underline cursor-pointer">
            Privacy Notice
          </span>
          <span className="text-link hover:text-[#c45500] hover:underline cursor-pointer">
            Help
          </span>
        </div>
        <p>© 1996-{new Date().getFullYear()}, Amazon.clone, Inc. or its affiliates</p>
      </div>
    </div>
  );
};

export default Login;

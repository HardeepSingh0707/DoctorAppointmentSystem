import { Link, useNavigate } from "react-router-dom";
import { useState } from "react";
import apiClient from '../axios/axios';

const Login = () => {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleLogin = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      const res = await apiClient.post('/users/login', { email, password });

      // Save auth state
      localStorage.setItem("userLoggedIn", "true");
      localStorage.setItem("userEmail", email);
      if (res.data.user?.name) {
        localStorage.setItem("userName", res.data.user.name);
      }
      if (res.data.token) {
        localStorage.setItem("authToken", res.data.token);
      }
      window.dispatchEvent(new Event("authChange"));
      navigate("/");
    } catch (err) {
      console.error(err);
      setError(err.response?.data?.message || "Login failed. Please check your credentials.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="relative h-screen flex items-center justify-center text-gray-800 overflow-hidden">
      <div
        className="absolute inset-0 bg-cover bg-center transition-transform duration-700 ease-out hover:scale-105"
        style={{
          backgroundImage:
            'url(https://png.pngtree.com/thumb_back/fw800/background/20220629/pngtree-concept-of-healthcare-and-medicine-in-a-hospital-the-doctors-medical-team-photo-photo-image_32175300.jpg)',
        }}
      />
      <div className="absolute inset-0 bg-black/45 transition duration-500" />

      <div className="relative z-10 w-full max-w-md bg-white/85 shadow-xl rounded-2xl p-8 backdrop-blur-sm transition-all duration-500 hover:-translate-y-1 hover:shadow-2xl">
        <h2 className="text-3xl font-bold text-center text-blue-600 mb-6 transition-all duration-500 hover:text-blue-700">
          Login to DocBook
        </h2>

        {error && (
          <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg text-sm mb-4">
            {error}
          </div>
        )}

        <form onSubmit={handleLogin} className="space-y-5 transition-all duration-500 ease-out">
          <div>
            <label className="block text-gray-700 mb-1 font-medium">
              Email
            </label>
            <input
              type="email"
              placeholder="Enter your email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full border border-gray-300 rounded-lg px-4 py-2 transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 hover:shadow-sm"
            />
          </div>

          <div>
            <label className="block text-gray-700 mb-1 font-medium">
              Password
            </label>
            <input
              type="password"
              placeholder="Enter your password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full border border-gray-300 rounded-lg px-4 py-2 transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 hover:shadow-sm"
            />
          </div>

          <p className="text-sm text-gray-600">
            Don't have an account?{" "}
            <Link
              to="/register"
              className="text-blue-600 font-medium hover:underline"
            >
              Register
            </Link>
          </p>

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-green-600 text-white py-2 rounded-lg font-semibold hover:bg-green-700 hover:scale-[1.02] transform transition-all duration-300 shadow-md hover:shadow-lg disabled:opacity-50"
          >
            {loading ? 'Logging in...' : 'Login'}
          </button>
        </form>
      </div>
    </div>
  );
};

export default Login;

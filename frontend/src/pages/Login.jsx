import React, { useState } from "react";
import {Link, useNavigate } from "react-router-dom";
import axios from "axios";
import SplashScreen from './SplashScreen'

const Login = () => {
  const [loading, setLoading] = useState(false)
  const navigate = useNavigate();
  const [isLogin, setIsLogin] = useState(true);

  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    password: "",
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };
 

  const handleSubmit = async (e) => {
  e.preventDefault();

  try {
    setLoading(true);

    const endpoint = isLogin
      ? "/api/auth/user/loginUser"
      : "/api/auth/user/register";

    const payload = isLogin
      ? {
          email: formData.email,
          password: formData.password,
        }
      : formData;

    const res = await axios.post(
      `${import.meta.env.VITE_API_BASE_URL}${endpoint}`,
      payload,
      { withCredentials: true }
    );

    console.log(res.data);

    setTimeout(() => {
      navigate("/Home");
    }, 3000);

  } catch (err) {
    console.log(err.response?.data || err.message);
    setLoading(false);
  }
};


if (loading) {
  return <SplashScreen />
}
  return (
    
    <div className="min-h-screen bg-gray-800 flex justify-center items-center">
      <div className="max-w-md w-full rounded-2xl p-6 bg-white shadow-lg backdrop-blur-2xl">
        <div className="flex bg-slate-200 p-1.5 rounded-full shadow-inner ">
          <button
            onClick={() => setIsLogin(true)}
            className={`w-1/2 py-3 rounded-full font-semibold transition-all duration-300 ${isLogin ? "bg-white shadow-lg" : "text-slate-600"}`}
          >
            Login
          </button>
          <button
            onClick={() => setIsLogin(false)}
            className={`w-1/2 py-3 rounded-full font-semibold transition-all duration-300 ${!isLogin ? "bg-white shadow-lg" : "text-slate-600"}`}
          >
            signup
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-3 mt-4">
          <div>
            {!isLogin && (
              <div>
                <label> FullName</label>

                <input
                  className="w-full border-2 border-slate-400 focus-ring-3 focus:outline-none focus:ring-blue-500 p-2 rounded-lg"
                  name="fullName"
                  onChange={handleChange}
                  value={formData.fullName}
                  type="text"
                  placeholder="Full Name"
                ></input>
              </div>
            )}
            <p></p>
          </div>
          <div>
            <label>Email</label>
            <input
              className="w-full border-2 border-slate-400 focus-ring-3 focus:outline-none focus:ring-blue-500 p-2 rounded-lg"
              name="email"
              onChange={handleChange}
              value={formData.email}
              type="email"
              placeholder="Enter Your Email"
            ></input>
            <p></p>
          </div>
          <div>
            <label>Password</label>
            <input
              className="w-full border-2 border-slate-400 focus-ring-3 focus:outline-none focus:ring-blue-500 p-2 rounded-lg"
              name="password"
              onChange={handleChange}
              value={formData.password}
              type="password"
              placeholder="Enter Your Password"
            ></input>
            <p></p>
          </div>
          <button
            className="bg-green-500 w-full rounded-lg py-2 px-4"
            type="submit"
          >
            Login
          </button>
          {isLogin && (
          <Link to='/forgot-password' ><p
              className="text-center underline hover:text-orange-700"
            >
              Forgot password
            </p></Link>
          )}
        </form>
      </div>
    </div>
  );
};

export default Login;

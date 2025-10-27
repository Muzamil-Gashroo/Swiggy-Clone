import { useState, useEffect } from "react";
import Footer from "./Footer";
import { IoMdLocate } from "react-icons/io";
import { RxCross1 } from "react-icons/rx";
// import { FcGoogle } from "react-icons/fc";
import { IoEye, IoEyeOff } from "react-icons/io5";   // 👁️ Eye icons
import { Link, useNavigate } from "react-router-dom";
import { API } from "../apiConfig";

console.log("abc@123");


export default function Signin() {
  const navigate = useNavigate();
  const [loginData, setLoginData] = useState({ phone: "", password: "" });
  const [index, setIndex] = useState(0);
  const [isOpen, setIsOpen] = useState(false);
  const [panelType, setPanelType] = useState("");
  const [showPassword, setShowPassword] = useState(false); // 👁️ State for password toggle  
  const [signupData, setSignupData] = useState({

    name: "",
    email: "",
    phone: "",
    password: "",
    
  });

  const sum_ups = [

    "Movie Marathon?",
    "Hungry?",
    "Unexpected Guests?",
    "Game Night?",
    "Cooking Gone Wrong?",
    "Late Nights Office?",

  ];


const handleLogin = async () => {

  try {

    const response = await fetch(API.USER_LOGIN, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(loginData),
    
    });

    const data = await response.json();

    if (data.success) {

      // Store user info or token (if backend provides JWT)
      // localStorage.setItem("userName", data.message); // example

      alert("Login successful: " + data.message);

      setIsOpen(false);
      navigate("/"); 
    
    } else {

      alert("Login failed: " + data.message);

    }
  } catch (err) {
    console.error("Error during login:", err);
  }
};


const handleSignup = async () => {

  try {

    const response = await fetch(API.USER_SIGNUP, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(signupData), 

    });

    const data = await response.json();

    if (data.success) {

      alert("Sign-up successful : " + data.message);

      navigate("/"); 
      setIsOpen(false);

    } else {

      alert("Signup failed: " + data.message);
    
    }}
    catch (err) {
    console.error("Error during signup:", err);
  }
};

  // --- Text rotation ---

  useEffect(() => {
    
    const interval = setInterval(() => {
    
      setIndex((prev) => (prev + 1) % sum_ups.length);
    
    }, 2000);
    
    return () => clearInterval(interval);

  }, []);

  return (
    <div>

      {/* Main Layout */}

      <div className="mx-w-[1200px] flex">
        {/* Left Section */}

        <div className="border border-red-400 w-[825px] mx-auto">
          {/* Navbar */}

          <nav className="flex justify-between items-center p-8 mt-[50px]">
            <Link to="/">
              <img
                className="h-[80px] w-[80px] ml-[95px]"
                src="images/swiggy-icon.webp"
                alt="Swiggy Logo"
              />
            </Link>

            <div className="flex gap-2 mr-[80px]">
              <button
                onClick={() => {
                  setIsOpen(true);
                  setPanelType("login");
                }}
                className="hover:text-[#ff5200] font-bold p-2"
              >
                Login
              </button>

              <button
                onClick={() => {
                  setIsOpen(true);
                  setPanelType("signup");
                }}
                className="bg-black text-white font-bold p-2 w-[90px]"
              >
                Sign up
              </button>
            </div>
          </nav>

          {/* Hero Text */}
          <div className="ml-[140px]">
            <h1 className="text-[40px] font-bold">{sum_ups[index]}</h1>
            <h5 className="text-[#02060cb3] text-[20px]">
              Order food from favourite restaurants near you.
            </h5>
          </div>

          {/* Search Bar */}
          <div className="flex justify-center mt-[40px] mr-[6px]">
            <input
              type="text"
              placeholder="Enter your delivery location"
              className="w-[420px] p-3 text-[16px] font-semibold border border-gray-400 hover:border-[#ff5200]"
            />
            <button className="flex items-center gap-1 m-1 p-1 ml-[-115px] font-semibold hover:bg-gray-200">
              <IoMdLocate /> Locate Me
            </button>
            <button className="bg-[#ff5200] text-white font-bold p-4">
              FIND FOOD
            </button>
          </div>

          {/* Cities List */}
          <div className="flex justify-center mr-[365px] p-3 mt-[10px] text-[15px] text-gray-400">
            POPULAR CITIES IN INDIA
          </div>

          <ul className="flex justify-center ml-[25px] gap-2 font-semibold list-none">
            <li>Jammu and Kashmir</li>
            <li className="text-gray-400">Bangalore</li>
            <li>Chennai</li>
            <li className="text-gray-400">Delhi</li>
            <li>Gurgaon</li>
            <li className="text-gray-400">Hyderabad</li>
            <li>Kolkata</li>
          </ul>

          <ul className="flex p-1 ml-[138px] gap-2 font-semibold list-none">
            <li className="text-gray-400">Mumbai</li>
            <li>Pune</li>
            <li className="text-gray-400">& more.</li>
          </ul>
        </div>

        {/* Right Section */}
        <div>
          <img
            className="h-[600px] w-[700px]"
            src="images/Lunch1.avif"
            alt="Lunch"
          />
        </div>
      </div>

      {/* Side Drawer */}
      {isOpen && (
        <div className="fixed inset-0 flex justify-end bg-black/50 z-50">
          <div className="relative w-[560px] h-full p-6 bg-[#faf9f9] shadow-lg animate-slideIn">
            {/* Close Button */}
            <div className="flex p-6">
              <button
                onClick={() => setIsOpen(false)}
                className="absolute top-4 left-4 text-2xl hover:text-[#ff5200] transition"
              >
                <RxCross1 />
              </button>
            </div>

            {/* Panel Content */}
            {panelType === "login" ? (
              <div>
                <h2 className="text-3xl font-bold mb-2">Login</h2>
                <p className="mb-6 text-sm text-gray-600">
                  or{" "}
                  <button
                    className="text-[#ff5200] font-semibold cursor-pointer hover:underline"
                    onClick={() => {
                      setIsOpen(true);
                      setPanelType("signup");
                    }}
                  >
                    create an account

                  </button>
                </p>
                  
                  {/* login panel */}
                <input
                  type="text"
                  placeholder="Phone number"
                  value={loginData.phone}
                  onChange={(e) =>
                    setLoginData({ ...loginData, phone: e.target.value })
                  }
                  className="w-full p-3 mb-4 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#ff5200]"
                />

                <input
                  type="password"
                  placeholder="Password"
                  value={loginData.password}
                  onChange={(e) =>
                    setLoginData({ ...loginData, password: e.target.value })
                  }
                  className="w-full p-3 mb-4 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#ff5200]"
                />

                <button
                  onClick={handleLogin}
                  className="w-full py-3 font-bold text-white bg-[#ff5200] rounded-lg hover:bg-[#e64500] transition"
                >
                  LOGIN
                </button>
              </div>
            ) : (
              // signup panel
              <div>
                <h2 className="p-2 mb-2 text-3xl font-semibold">Sign Up</h2>
                <p className="mb-6 ml-[8px] text-sm text-gray-600">
                  or{" "}
                  <button
                    className="text-[#ff5200] font-semibold cursor-pointer hover:underline"
                    onClick={() => {
                      setIsOpen(true);
                      setPanelType("login");
                    }}
                  >
                    Log in
                  </button>
                </p>

                {/* Phone Input */}
                <input
                  type="text"
                  placeholder="Phone number"
                  className="w-full p-3 mb-4 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-black"
                  value={signupData.phone}
                  onChange={(e) =>
                    setSignupData({ ...signupData, phone: e.target.value })
                  }
                />

                {/* Name Input */}
                <input
                  type="text"
                  placeholder="Name"
                  className="w-full p-3 mb-4 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-black"
                  value={signupData.name}
                  onChange={(e) =>
                    setSignupData({ ...signupData, name: e.target.value })
                  }
                />

                {/* Email Input */}
                <input
                  type="text"
                  placeholder="Email"
                  className="w-full p-3 mb-4 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-black"
                  value={signupData.email}
                  onChange={(e) =>
                    setSignupData({ ...signupData, email: e.target.value })
                  }
                />

                {/* 👁️ Password Input with Eye Toggle */}
                {/* <input type="submit" /> */}
                <div className="relative">
                  <input
                    type={showPassword ? "text" : "password"}
                    placeholder="Password"
                    className="w-full p-3 mb-4 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-black"
                    value={signupData.password}
                    onChange={(e) =>
                      setSignupData({
                        ...signupData,
                        password: e.target.value,
                      })
                    }
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-4 top-3 text-gray-600 hover:text-black"
                  >
                    {showPassword ? <IoEyeOff size={22} /> : <IoEye size={22} />}
                  </button>
                </div>

                {/* Signup Button */}
                <button
                  onClick={handleSignup}
                  className="w-full py-3 font-bold text-white bg-[#ff5200] rounded-lg hover:bg-gray-800 transition"
                >
                  SIGN UP
                </button>

                {/* Google Button */}

                {/* <div className="flex items-center justify-center w-full gap-2 py-3 mt-1 font-bold text-white bg-[#3e61d3] rounded-lg hover:bg-gray-800 transition">
                  <div className="p-2 bg-white">
                    <FcGoogle />
                  </div>
                  <button>Sign in with Google</button>
                </div> */}

              </div>
            )}
          </div>
        </div>
      )}

      {/* Mid Image */}
      <div>
        <img src="images/sign-mid.png" alt="Sign Mid" />
      </div>

      {/* Footer */}
      <Footer />
    </div>
  );
}

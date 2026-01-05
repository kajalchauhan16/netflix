import React, { useState,useEffect } from "react";
import { Signup } from "../services/apiServices";
import { useNavigate } from "react-router-dom";

const SignupPage = () => {
  const navigate = useNavigate();

  const [username, setUsername] = useState();
  const [email, setEmail] = useState();
  const [password, setPassword] = useState();
  const [confirmPassword, setConfirmPassword] = useState();

    // useEffect(() => {
    //   const loggeduser = JSON.parse(localStorage.getItem("user"));
    //   console.log(loggeduser);
    //   if (loggeduser) {
    //     navigate("/user");
    //   }
    // }, [navigate]);
  

  const handleSignup = async (e) => {
    e.preventDefault();

    if (password !== confirmPassword) {
      alert("Passwords do not match");
      return;
    }

    try {
      const res = await Signup({ username, email, password });
console.log(res)

     localStorage.setItem("user", JSON.stringify(res.user));

    console.log(`signned userr${res.user}`);
      alert("Signup successful");
      console.log(password);
      navigate("/user");
    } catch (error) {
      alert("Signup failed");
    }
  };

  return (
    <div
      className="flex flex-col h-screen text-white relative"
      style={{ backgroundImage: "url('/bgimg.jpg')" }}
    >
      <div className="absolute inset-0 bg-black opacity-70 z-0"></div>

      <img
        src="logo.png"
        alt="netflix logo img"
        width={200}
        height={200}
        className="z-50 ml-50 -mt-10"
      />

      <div className="flex flex-col justify-center items-center z-50">
        <div className="bg-black text-white p-10 space-y-4">
          <h2 className="text-4xl font-bold">Sign Up</h2>
          <form className="flex flex-col justify-center text-center space-y-4">
            <input
              placeholder="Enter name"
              onChange={(e) => setUsername(e.target.value)}
              className="ring p-2 bg-black"
            />
            <input
              placeholder="Email"
              onChange={(e) => setEmail(e.target.value)}
              className="ring p-2 bg-black"
            />
            <input
              type="password"
              placeholder="Password"
              onChange={(e) => setPassword(e.target.value)}
              className="ring p-2 bg-black"
            />
            <input
              type="password"
              placeholder="Confirm Password"
              onChange={(e) => setConfirmPassword(e.target.value)}
              className="ring p-2 bg-black"
            />

            <button
              type="button"
              onClick={handleSignup}
              className="bg-red-600 w-max-2xl rounded-sm px-4 py-2 text-white"
            >
              Sign Up
            </button>

            <div className="flex flex-row justify-center gap-2 mt-2">
              <p className="text-gray-400">Already have an account?</p>
              <a href="/login">
                <b>Sign In</b>
              </a>
            </div>
          </form>

          <p className="text-gray-400 text-sm mt-4">
            This page is protected by Google reCAPTCHA to ensure you're not a
            bot.
          </p>
        </div>
      </div>
    </div>
  );
};

export default SignupPage;



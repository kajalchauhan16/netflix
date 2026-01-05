import React, { useEffect, useState } from "react";

import { Login } from "../services/apiServices";
import { useNavigate } from "react-router-dom";

const LoginPage = () => {
  const navigate = useNavigate();
  // const [username, setUsername] = useState();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  //   const savedUser = JSON.parse(localStorage.getItem("user"));
  //   console.log(savedUser);
  // const savedPassword = savedUser?.data?.password;
  // console.log(savedPassword);

  // useEffect(() => {
  //   const loggeduser = JSON.parse(localStorage.getItem("user"));
  //   console.log(loggeduser);
  //   if (loggeduser) {
  //     navigate("/user");
  //   }
  // }, [navigate]);

  const handleLogin = async (e) => {
    e.preventDefault();

    //     const savedUser = JSON.parse(localStorage.getItem("user"));
    // console.log(savedUser);

    //    if (password !== user.password) {
    //   alert("Passwords do not match");
    //   return;
    // }

    if (!email || !password) {
      alert("All details required");
      return;
    }
    try {
      const res = await Login({
        // username:username,
        email: email,
        password: password,
      });

   

      localStorage.setItem("token", res.token);
   
      localStorage.setItem("user", JSON.stringify(res.user));

      navigate("/user");
    } catch (error) {
      console.log(error); 
      alert(
        error.response?.data ||
          error.response?.data?.message ||
          "Invalid email or password"
      );
    }
  };

  return (
    <div
      className="flex flex-col h-screen text-white relative "
      style={{ backgroundImage: "url('/bgimg.jpg')" }}
    >
      <div className="absolute inset-0 bg-black opacity-70 z-0"></div>
      <img
        src="logo.png "
        alt="netflix logo img"
        width={200}
        height={200}
        className="z-50 ml-50 -mt-10"
      />
      <div className=" flex flex-col justify-center items-center z-50 ">
        <div className=" bg-black  text-white p-10 space-y-4">
          <h2 className="text-4xl font-bold ">Sign In</h2>
          <form className="flex flex-col justify-center text-center space-y-4 ">
            {/* <input
            placeholder="username "
            onChange={(e) => setUsername(e.target.value)}
            className="ring p-2 bg-black "
          /> */}
            <input
              placeholder="Email "
              onChange={(e) => setEmail(e.target.value)}
              className="ring p-2 bg-black "
            />
            <input
              type="password"
              placeholder="Password"
              onChange={(e) => setPassword(e.target.value)}
              className="ring p-2 bg-black"
            />

            <button
              type="button"
              onClick={handleLogin}
              className="bg-red-600 w-max-2xl rounded-sm px-4 py-2 text-white"
            >
              Sign In
            </button>

            <p>OR</p>
            <a href="/">
              <button className="bg-gray-500 w-full rounded-sm px-4 py-2 text-white">
                Use a sign-In code
              </button>
            </a>
            <a href="/">Forgot password?</a>
          </form>
          <div className="flex flex-col gap-2">
            <div className="flex flex-row gap-2">
              <input type="checkbox" />
              <p>Remember me</p>
            </div>
            <div className=" flex flex-row">
              <p className="text-gray-400">New to Netflix? </p>
              <a href="/signup">
                {" "}
                <b>Sign up now.</b>
              </a>
            </div>

            <p className="text-gray-400">
              <small>
                {" "}
                This page is protected by Google reCAPTCHA to ensure you're not
                a bot.
              </small>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;


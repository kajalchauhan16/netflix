import React, { useEffect } from "react";
import { Delete } from "../services/apiServices";
import { useNavigate } from "react-router-dom";

const User = () => {
   const navigate = useNavigate();

  const loggeduser = JSON.parse(localStorage.getItem("user"));

  useEffect(() => {
    if (!loggeduser) {
      navigate("/login");
    }
  }, [loggeduser, navigate]);

  const handleDelete = async () => {
    try {
      await Delete(loggeduser._id);

      localStorage.clear();
      alert("User deleted");
      navigate("/");
    } catch (err) {
      console.log(err);
      alert("Delete failed");
    }
  };

  if (!loggeduser) return null;
  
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
      <div className="flex flex-col  justify-center items-center z-50">
        <div className="bg-black border border-gray-600 text-white p-10 space-y-4">
          <h2 className="text-4xl font-bold">User Details</h2>
          <div className="flex flex-col justify-center text-center space-y-4">
            {/* <p>Username: {loggeduser.data.username}</p> */}
            <p>Email: {loggeduser.email}</p>
            <button
              type="button"
              onClick={() => handleDelete(loggeduser._id)}
              className="bg-red-600 w-max-2xl rounded-sm px-4 py-2 text-white"
            >
              Delete
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default User;


 
 

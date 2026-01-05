import axios from "axios";

const API = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL || "http://localhost:8000/auth",
});

export const Login = async (data) => {
  try {
    const res = await API.post("http://localhost:8000/auth/login", data);
       {
     if (res.data.success === true) {
    
              alert("successfull")
      } 

      return res.data;
    }
  } catch (error) {
    throw error ;
  }
};

export const Signup = async(data) => {
  return axios.post("http://localhost:8000/auth/signup",data);
}


export const Delete = async(id) => {
  return axios.delete(`http://localhost:8000/auth/delete/${id}`);
}

import { Navigate, Outlet } from 'react-router-dom';


const Layout = () => {

  const loggeduser = JSON.parse(localStorage.getItem("user"));
   if(loggeduser){
      return <Navigate to='/' />
  }else{

    return <Outlet/>
  }
}



export default Layout
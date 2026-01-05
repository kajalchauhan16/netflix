import { Navigate, Outlet } from 'react-router-dom';


const ProtectedLayout = () => {

   const loggedinuser = JSON.parse(localStorage.getItem("user" , ));
  
  if(loggedinuser){
    return <Outlet/>
  }else{
    return <Navigate to='/login' />
  }
}



export default ProtectedLayout
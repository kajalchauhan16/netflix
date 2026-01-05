import { Navigate, Outlet } from 'react-router-dom';


const SignLayout = () => {

  const signeduser = JSON.parse(localStorage.getItem("user"));
 
  if(signeduser){
      return <Navigate to='/' />
  }else{

    return <Outlet/>
  }
}



export default SignLayout
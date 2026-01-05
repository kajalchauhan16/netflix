import Home from './pages/home/Home'
import Login from './pages/Login'

import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import Signup from './pages/Signup'
import User from './pages/User'
import ProtectedLayout from './components/ProtectedLayout'
import Layout from './components/Layout'
import SignLayout from './components/SignLayout'

const router = createBrowserRouter([

{element:<Layout />,
    children:[
      {
    path: "/login",
    element: <Login />
      }]
  },

   {element:<SignLayout />,
    children: [ 
      {
    path: "/signup",
    element: <Signup />
      } 
    ]
  },


  {
    element: <ProtectedLayout />,   
    children: [
      {
        path: "/",
        element: <Home />
      },
      {
    path: "/user",
    element: <User />
  }
          ]
  },

  

  
])

const App = () => {
  return <RouterProvider router={router} />
}

export default App

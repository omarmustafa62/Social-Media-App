import './App.css'
import { createBrowserRouter , RouterProvider } from "react-router-dom";
import Layout from './Layout/Layout';
import AuthLayout from './Layout/AuthLayout';
import Home from './Pages/Home/Home';
import Profile from './Pages/Profile/Profile';
import Login from './Pages/Login/Login';
import Register from './Pages/Register/Register';
import Notfound from './Pages/Notfound/Notfound';
import AuthContextProvider from './Context/AuthContextProvider';
import ProtectedRoute from './Components/ProtectedRoute/ProtectedRoute';
import ReverseProtectedRoute from './Components/ProtectedRoute/ReverseProtectedRoute';
import {QueryClientProvider, QueryClient } from "@tanstack/react-query"
import PostDetails from './Pages/PostDetails/PostDetails';
import { Toaster } from 'react-hot-toast';
import {useNetworkState} from 'react-use';
import Offline from './Components/Offline/Offline';



const queryClient = new QueryClient()
function App() {

  const {online} = useNetworkState()

  const direction = navigator.language.toLowerCase().startsWith("ar")
    ? "rtl"
    : "ltr";

  const routers = createBrowserRouter([
    {
      path : "" ,
      element : <Layout /> ,
      children : [
        {index : true , element : <ProtectedRoute><Home /></ProtectedRoute>},
        {path : "home" , element : <ProtectedRoute><Home /></ProtectedRoute>},
        {path : "profile" , element : <ProtectedRoute><Profile /></ProtectedRoute>},
        {path : "postdetails/:id" , element : <ProtectedRoute><PostDetails /></ProtectedRoute>},
        {path : "*" , element : <Notfound />},
    ]},
    {element : <AuthLayout /> ,
    children : [
      {path : "login" , element : <ReverseProtectedRoute><Login /></ReverseProtectedRoute>},
      {path : "register" , element : <ReverseProtectedRoute><Register /></ReverseProtectedRoute>},
    ]},

  ], {
    basename: import.meta.env.BASE_URL,
  })

  return (
    <>
      {!online && (
        <Offline />
      )}
      <div dir={direction}>
      <QueryClientProvider client={queryClient}>
  
      <AuthContextProvider>
        <Toaster />
        <RouterProvider router={routers}></RouterProvider>
      </AuthContextProvider>
      </QueryClientProvider>
      </div>
    </>
  )
}

export default App

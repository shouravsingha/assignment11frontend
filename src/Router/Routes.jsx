import { createBrowserRouter } from "react-router";
import RootLayout from "../Root/RootLayout";
import Home from "../Pages/Home";
import Services from "../Pages/Services";
import MyProfile from "../Pages/Dashboard/MyPfofile/MyProfile";
import Login from "../Pages/Login";
import Register from "../Pages/Register";
import PrivateRoute from "./PrivateRoute";
import ServiceDetails from "../Pages/ServiceDetails";
import ForgetPass from "../Pages/ForgetPass";
import Error from "../Pages/Error";
import AddListing from "../Pages/AddListing";
import MyListing from "../Pages/MyListing";
import UpdateListing from "../Pages/UpdateListing";
import MyOrders from "../Pages/MyOrders";
import DashboardLayout from "../DashboardLayout/DashboardLayout";
import MainDashboard from "../Pages/Dashboard/MainDashboard/MainDashboard";
import CreateDonation from "../Pages/Dashboard/CreateDonation/CreateDonation";
import AllUsers from "../Pages/Dashboard/AllUsers/AllUsers";

const router = createBrowserRouter([
  {
    path: "/",
    element: <RootLayout></RootLayout>,
    errorElement: <Error></Error>,
    children: [
      {
        path: "/",
        element: <Home></Home>
      },
      {
        path: "/services",
        element: <Services></Services>
      },

      {
        path: "/login",
        element: <Login></Login>
      },
      {
        path: "/register",
        element: <Register></Register>
      },

      {
        path: "/details/:myId",
        element: <PrivateRoute><ServiceDetails></ServiceDetails></PrivateRoute>
      },
      {
        path: "/forget/:email",
        element: <ForgetPass></ForgetPass>
      },
      {
        path: "/addlisting",
        element: <PrivateRoute><AddListing></AddListing></PrivateRoute>
      },
      {
        path: '/mylisting',
        element: <PrivateRoute><MyListing></MyListing></PrivateRoute>
      },
      {
        path: '/updatelisting/:id',
        element: <UpdateListing></UpdateListing>
      },
      {
        path: '/myorders',
        element: <PrivateRoute><MyOrders></MyOrders></PrivateRoute>
      }
    ]
  },
  {
    path: 'dashboard',
    element: <PrivateRoute><DashboardLayout></DashboardLayout></PrivateRoute>,
    children: [
      {
        path: '/dashboard',
        element: <PrivateRoute><MainDashboard></MainDashboard></PrivateRoute>
      },
      {
        path: 'all-users',
        element: <PrivateRoute><AllUsers></AllUsers></PrivateRoute>
      },
      {
        path: 'createdonation',
        element: <CreateDonation></CreateDonation>,
        loader: () => fetch('/districts.json').then(res => res.json())
      },
      {
        path: "myprofile",
        element: <PrivateRoute><MyProfile></MyProfile></PrivateRoute>
      },
    ]
  }
]);

export default router;


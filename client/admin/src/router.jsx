import { createBrowserRouter } from "react-router-dom";
import Home from "@pages/Home.jsx";
import Login from "@pages/Login";
import SignUp from "@pages/SignUp";

// // All the components that are used in the layout
import { AdminLayout, GuestLayout } from "@layouts";

// // All the components that are used in the admin dashboard
 import {
  AdminDashboard,
  UserManagement,
  //TurfList,
  //AllTurf,
   TransactionSection,
  AddTurf,
  //EditTurfs,
  TurfManagement,
  //OwnerManagement,
  OwnerReviews,
  OwnerBookings
 } from "@components/admin";

import ProtectedRoute from "@components/ProtectedRoute/ProtectedRoute";

// // 404 page
import { NotFound } from "@components/common";

const router = createBrowserRouter([
  {
    path: "/",
    element: <GuestLayout />,
    errorElement: <NotFound />,
    children: [
      {
        path: "",
        element: <Home />,
      },
      {
        path: "login",
        element: <Login />,
      },
      {
        path: "signup",
        element: <SignUp />,
      },
    ],
  },
  {
     path: "/admin",
     element: (
       <ProtectedRoute requiredRole="admin">
         <AdminLayout />
       </ProtectedRoute>
     ),
    children: [
     // Admin Dashboard - Main overview page
      { 
        index: true, 
        element: <AdminDashboard /> 
      },

      // User Management - Manage all users
      { 
        path: "users", 
        element: <UserManagement /> 
      },

      // Turf Management - Manage all turfs across all owners
       { 
         path: "turfs", 
         element: <TurfManagement/> 
       },

       // Add New Turf - Admin can add turfs for any owner
       { 
         path: "add-turf", 
         element: <AddTurf /> 
       },

        // Bookings Management - View and manage all bookings
       { 
         path: "bookings", 
         element: <OwnerBookings /> 
       },


      // Transaction Management - View all financial transactions
       { 
         path: "transactions", 
         element: <TransactionSection /> 
       },

        // Reviews Management - Manage all reviews across platform
       { 
          path: "reviews", 
          element: <OwnerReviews/> 
       },
    ],
  }
])

//       // Owner Management - Integrated owner functionality
//       {
//         path: "owners",
//         children: [
//           // List all owners
//           { 
//             index: true, 
//             element: <OwnerManagement /> 
//           },
//           // View specific owner's turfs
//           { 
//             path: ":ownerId/turfs", 
//             element: <TurfList /> 
//           },
//         ],
//       },

//       // Turf Management - Manage all turfs across all owners
//       { 
//         path: "turfs", 
//         element: <AllTurf /> 
//       },

//       // Add New Turf - Admin can add turfs for any owner
//       { 
//         path: "add-turf", 
//         element: <AddTurf /> 
//       },

//       // Edit Turf - Admin can edit any turf
//       { 
//         path: "turfs/:turfId/edit", 
//         element: <AddTurf /> 
//       },

//       // Bookings Management - View and manage all bookings
//       { 
//         path: "bookings", 
//         element: <BookingsManagement /> 
//       },

//       // Reviews Management - Manage all reviews across platform
//       { 
//         path: "reviews", 
//         element: <ReviewsManagement /> 
//       },

//       // Transaction Management - View all financial transactions
//       { 
//         path: "transactions", 
//         element: <TransactionSection /> 
//       },

//       // Analytics & Reports (optional future routes)
//       // {
//       //   path: "analytics",
//       //   element: <AnalyticsPage />
//       // },
//       // {
//       //   path: "reports", 
//       //   element: <ReportsPage />
//       // },
//     ],
//   },
//)};

export default router;
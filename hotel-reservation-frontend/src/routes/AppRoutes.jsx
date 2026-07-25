import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";

import Login from "../pages/Login";
import Dashboard from "../pages/Dashboard";
import Users from "../pages/Users";
import Customers from "../pages/Customers";
import Rooms from "../pages/Rooms";
import AddRoom from "../pages/AddRoom";
import EditRoom from "../pages/EditRoom";
import Reservations from "../pages/Reservations";
import Payments from "../pages/Payments";
import AddCustomer from "../pages/AddCustomer";
import EditCustomer from "../pages/EditCustomer";
import AddReservation from "../pages/AddReservation";
import EditReservation from "../pages/EditReservation";
import AddPayment from "../pages/AddPayment";
import AddUser from "../pages/AddUser";
import EditUser from "../pages/EditUser";
import ProtectedRoute from "./ProtectedRoute";
import RoleProtectedRoute from "./RoleProtectedRoute";
import Reports from "../pages/Reports";
import EditPayment from "../pages/EditPayment";
 import Invoice from "../pages/Invoice";

function AppRoutes() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Navigate to="/login" />} />

        <Route path="/login" element={<Login />} />
       
        <Route path="/dashboard" element={  <ProtectedRoute> <Dashboard /></ProtectedRoute> }/>

        <Route path="/users" element={<ProtectedRoute> <RoleProtectedRoute allowedRoles={["Admin"]}>   <Users /></RoleProtectedRoute></ProtectedRoute>}/>
       
        <Route path="/customers" element={ <ProtectedRoute>  <Customers /></ProtectedRoute>}/>

        <Route path="/customers/add" element={<AddCustomer />} />
        <Route path="/customers/edit/:id" element={<EditCustomer />}/>

   
        <Route path="/rooms" element={ <ProtectedRoute>  <Rooms /> </ProtectedRoute>}/>
        <Route path="/rooms/add" element={<AddRoom />} />
        <Route path="/rooms/edit/:id" element={<EditRoom />} />

 
        <Route path="/reservations" element={   <ProtectedRoute>    <Reservations />  </ProtectedRoute>}/>
        <Route path="/reservations/add" element={<AddReservation />}/>
        <Route path="/reservations/edit/:id" element={<EditReservation />}/>

        <Route path="/payments" element={<ProtectedRoute><Payments /></ProtectedRoute>}/>

        <Route path="/payments/add" element={<AddPayment />}/>
        <Route path="/payments/edit/:id" element={<EditPayment />}/>
        
   
  <Route path="/users/add" element={ <ProtectedRoute>  <RoleProtectedRoute  allowedRoles={["Admin"]} > <AddUser /> </RoleProtectedRoute> </ProtectedRoute> }/>

    <Route path="/reports" element={<Reports />} />
  
  <Route path="/users/edit/:id" element={  <ProtectedRoute> <RoleProtectedRoute  allowedRoles={["Admin"]} > <EditUser />
      </RoleProtectedRoute>
    </ProtectedRoute>}/>
    
    <Route path="/invoice/:id" element={<Invoice />}/>


      </Routes>
    </BrowserRouter>
  );
}

export default AppRoutes;
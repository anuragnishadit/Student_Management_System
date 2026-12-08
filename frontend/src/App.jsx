import {BrowserRouter,Routes,Route} from "react-router-dom";
import Signup from "./Sign";
import Login from "./Login";
import Dashboard from "./Dashboard";
import DashboardHome from "./DashboardHome";

import Clients from "./Clients";
import Courses from "./Courses";
import Product from "./Product";
import Reports from "./Reports";
import Settings from "./Settings";

function App(){
  return(
    <BrowserRouter>
    <Routes>
      <Route path="/" element={<Signup/>} />
      <Route path="/signup" element={<Signup/>} />
      <Route path="/login" element={<Login/>} />
      <Route path="/dashboard" element={<Dashboard/>} >
      <Route index element={<DashboardHome/>}/>
      <Route path="clients" element={<Clients/>}/>
      <Route path="courses" element={<Courses/>}/>
      <Route path="product" element={<Product/>}/>
      <Route path="reports" element={<Reports/>}/>
      <Route path="settings" element={<Settings/>}/>
      </Route>
   
    </Routes>
    </BrowserRouter>
  )
}
export default App;
import { Route, Routes } from "react-router-dom";
import "./App.css";
import Cities from "./components/pages/superAdmin/cities/cities";
import DashBoard from "./components/pages/superAdmin/dashboard/dashboard";
import Organization from "./components/pages/superAdmin/organization/organization";
import Login from "./components/users/loginUser/login";
// import LayOut from './components/layOut'
import LoginAuth from "./loginAuth";

function App() {
  return (
    <>
      <Routes>
        <Route>
          <Route path="/" element={<Login />} />
        </Route>
        <Route element={<LoginAuth />}>
          <Route path="/dashboard" element={<DashBoard />} />
          <Route path="/cities" element={<Cities />} />
          <Route path="/organization" element={<Organization />} />
        </Route>
      </Routes>
    </>
  );
}

export default App;

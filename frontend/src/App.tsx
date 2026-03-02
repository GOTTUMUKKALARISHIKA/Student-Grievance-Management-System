import {Routes,Route} from 'react-router-dom';
import Navbar from "./components/Navbar.tsx";
import Login  from "./pages/Login.tsx";
import Register from './pages/Register.tsx';
import SubmitGrievance from './pages/SubmitGrievance.tsx';
import Dashboard from './pages/Dashboard.tsx';
import ViewGrievance from './pages/ViewGrievance.tsx';


function App() {
  

  return (
    <>
      <Navbar />
      <Routes>
        <Route path="/" element={<Login/>}/>
        <Route path="/register" element={<Register/>} />
        <Route path="/submitgrievance" element={<SubmitGrievance/>} />
        <Route path="/dashboard" element={<Dashboard/>}/>
        <Route path="/viewgrievance" element={<ViewGrievance/>} />
      </Routes>

    </>
    
  );
}

export default App

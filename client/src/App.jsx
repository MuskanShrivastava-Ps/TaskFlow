import Register from './pages/Register.jsx';
import Login from './pages/Login.jsx';
import Dashboard from './pages/Dashboard.jsx'
import Projects from './pages/Projects.jsx';
import Tasks from './pages/Tasks.jsx';
import Schedule from './pages/Schedule.jsx';
import Settings from './pages/Settings.jsx';
import ProjectDetails from './pages/ProjectDetails.jsx';
import { Routes, Route } from 'react-router-dom';
import ProtectedRoute from './components/ProtectedRoute.jsx';
import MainLayout from './components/MainLayout.jsx';
import Landingpage from './pages/Landingpage.jsx';


function App(){
  return(
    <Routes>
      <Route path="/register" element={<Register />}></Route>
      <Route path="/login" element={<Login />}></Route>
      <Route path="/" element={<Landingpage />}></Route>


      <Route element={<ProtectedRoute />}>
        <Route element={<MainLayout />}>
          <Route path='/dashboard' element={<Dashboard/>}></Route>
          <Route path='/projects' element={<Projects />}></Route>
          <Route path='/tasks' element={<Tasks />}></Route>
          <Route path='/schedule' element={<Schedule />}></Route>
          <Route path='/settings' element={<Settings />}></Route>
          <Route path='/projects/:id' element={<ProjectDetails/>}></Route>
        </Route>
      </Route>
    </Routes>
  )
}

export default App;  
import { Navigate, Route, Routes } from 'react-router-dom'
import './App.css'
import { Login } from './pages/Login';
import { Layout } from './components/layout/Layout';
import { AdminDashboard } from './pages/dashboard/AdminDashboard';
import { TeamLeadDashboard } from './pages/dashboard/TeamLeadDashboard';
import { EmployeeDashboard } from './pages/dashboard/EmployeeDashboard';
import { Attendance } from './pages/attendence/Attendance';
import { Leaves } from './pages/leaves/Leaves';
import { Salary } from './pages/salary/Salary';
import { CalendarPage } from './pages/calender/CalendarPage';
import ProtectedRoute from './routes/ProtectedRoute';

function App() {

  return (
    <Routes>
      <Route path='/login' element={<Login />} />

      <Route element={<ProtectedRoute />} >
        <Route element={<Layout />}>
          <Route path='/dashboard/admin' element={<AdminDashboard />} />
          <Route path='/dashboard/team-lead' element={<TeamLeadDashboard />} />
          <Route path='/dashboard/employee' element={<EmployeeDashboard />}/>
          <Route path='/attendance' element={<Attendance />} />
          <Route path='/leaves' element={<Leaves />} />
          <Route path='/salary' element={<Salary />} />
          <Route path='/calender' element={<CalendarPage />} />
        </Route>
      </Route>

      <Route path='*' element={<Navigate to="/login" />} />
    </Routes>
  );
}

export default App

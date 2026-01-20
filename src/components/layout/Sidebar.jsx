import { Link } from 'react-router-dom'

export const Sidebar = () => {
  return (
    <aside className='w-80 bg-white shadow-md p-4'>
        <h2 className='text-xl font-bold mb-6'>EMS</h2>
        <nav className='space-y-3 flex flex-col'>
            <Link to="/attendance">Attendance</Link>
            <Link to="/leaves">Leaves</Link>
            <Link to="/salary">Salary</Link>
            <Link to="/calender">Calendar</Link>
        </nav>
    </aside>
  )
};

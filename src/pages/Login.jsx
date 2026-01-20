import React, { useState } from 'react'
import {useAuth} from "../context/AuthContext"

export const Login = () => {
    const [role, setRole] = useState("EMPLOYEE");
    const { login } = useAuth();

  return (
    <div className='min-h-screen flex items-center justify-center bg-gray-100'>
        <div className='bg-white p-6 rounded w-80 shadow'>
            <h1 className='text-xl font-bold mb-4'>Login</h1>
            <select onChange={(e) => setRole(e.target.value)} className='border p-2 w-full mb-4'>
                <option value="EMPLOYEE">Employee</option>
                <option value="OWNER">Owner</option>
                <option value="TEAM_LEAD">Team Lead</option>
            </select>
            <button onClick={() => login(role)} className='bg-blue-500 w-full py-2 rounded text-white'>
                Login
            </button>
        </div>
    </div>
  )
}

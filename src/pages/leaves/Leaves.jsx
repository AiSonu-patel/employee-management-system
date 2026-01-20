import React, { useState } from 'react'
import { useAuth } from '../../context/AuthContext'
import { leaves as mockLeaves } from '../../data/leaves';

export const Leaves = () => {
    const {user} = useAuth();
    const [leaves, setLeaves] = useState(mockLeaves);

    const updateStatus = (id, status) => {
        setLeaves(leaves.map(l => l.id === id ? {...l, status} : l));
    };

  return (
    <div className='bg-white p-6 rounded shadow'>
        <h1 className='text-xl font-bold mb-4'>Leave Management</h1>
        <table className='w-full border'>
            <thead className='bg-gray-100'>
                <tr>
                    <th className='border p-2'>Employee</th>
                    <th className='border p-2'>From</th>
                    <th className='border p-2'>To</th>
                    <th className='border p-2'>Reason</th>
                    <th className='border p-2'>Status</th>
                    {user.role !== "EMPLOYEE" && <th className='border p-2'>Action</th>}
                </tr>
            </thead>
            <tbody>
                {
                    leaves.map( l => (
                        <tr key={l.id}>
                            <td className='border p-2'>{l.employee}</td>
                            <td className='border p-2'>{l.from}</td>
                            <td className='border p-2'>{l.to}</td>
                            <td className='border p-2'>{l.reason}</td>
                            <td className='border p-2'>{l.status}</td>
                            {user.role !== "EMPLOYEE" && l.status === "PENDING" && (
                                <td className='border p-2'>
                                    <button onClick={() => updateStatus(l.id, "APPROVED")} className='bg-green-500 text-white px-2 py-1 rounded mr-2'>Approve</button>
                                    <button onClick={() => updateStatus(l.id, "REJECTED")} className='bg-red-500 text-white px-2 py-1 rounded'>Reject</button>
                                </td>
                            )}
                        </tr>
                    ))
                }
            </tbody>
        </table>
    </div>
  )
}

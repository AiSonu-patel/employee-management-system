import React from 'react'
import { holidays } from '../../data/holidays'

export const CalendarPage = () => {
  return (
    <div className='bg-white p-6 rounded shadow'>
        <h1 className='text-xl font-bold mb-4'>Holiday Calendar</h1>
        
        <table className='w-full border'>
            <thead className='bg-gray-100'>
                <tr>
                    <th className='border p-2'>Date</th>
                    <th className='border p-2'>Holiday</th>
                    <th className='border p-2'>Type</th>
                </tr>
            </thead>
            <tbody>
                {holidays.map(h => (
                    <tr key={h.id}>
                        <td className='border p-2'>{h.date}</td>
                        <td className='border p-2'>{h.name}</td>
                        <td className='border p-2'>{h.type}</td>
                    </tr>
                ))}
            </tbody>
        </table>
    </div>
  )
}

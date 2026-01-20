import React, { useState } from 'react'

export const Attendance = () => {
    const [inTime, setInTime] = useState(null);
    const [outTime, setOutTime] = useState(null);

  return (
    <div className='bg-white p-6 rounded shadow'>
        <h className='text-xl font-bold mb-4'>Attendance</h>
        <div className='flex gap-2 mt-4'>
            <button 
                disabled={!!inTime}
                onClick={() => setInTime(new Date().toLocaleTimeString())}
                className='bg-green-500 px-4 py-2 rounded text-white mr-2 disabled:opacity-50'
            >
                In Time
            </button>
            <button 
                disabled={!inTime || !!outTime}
                onClick={() => setOutTime(new Date().toLocaleTimeString())}
                className='bg-red-500 px-4 py-2 rounded text-white disabled:opacity-50'
            >
                Out Time
            </button>
        </div>
        <p><strong>In Time:</strong> {inTime || "--"}</p>
        <p><strong>Out Time:</strong> {outTime || "--"}</p>
    </div>
  )
}

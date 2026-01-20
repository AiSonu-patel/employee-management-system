import React from 'react'

export const AdminDashboard = () => {
    const cards = [
        "Total Employees",
        "Attendence Summary",
        "Pending Leaves",
        "Salary Overview",
    ];

  return (
    <div className='grid grid-cols-1 md:grid-cols-4 gap-4'>
        {cards.map((item) => (
            <div key={item} className='bg-white p-4 rounded shadow'>
                <h3 className='font-semibold'>{item}</h3>
                <p className='text-2xl mt-2'>--</p>
            </div>
        ))
        }
    </div>
  )
}

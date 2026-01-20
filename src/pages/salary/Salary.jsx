import React from 'react'

export const Salary = () => {
    const basic = 30000;
    const allowance = 5000;
    const deductions = 2000;

  return (
    <div className='bg-white p-6 rounded shadow max-w-md'>
        <h1 className='text-xl font-bold mb-4'>Salary Slip</h1>

        <div className='flex justify-between'><span>Basic</span><span>₹{basic}</span></div>
        <div className='flex justify-between'><span>Allowance</span><span>₹{allowance}</span></div>
        <div className='flex justify-between text-red-500'><span>Deductions</span><span>-₹{deductions}</span></div>
        <hr className='my-2' />
        <div className='flex justify-between font-bold'>
            <span>Net Salary</span>
            <span>₹{basic + allowance - deductions}</span>
        </div>
    </div>
  )
}

import React from 'react'

function Logo({width = '100px'}) {
  return (
    <div className='flex items-center gap-2 font-bold text-xl text-white'>
      <div className='bg-white text-gray-800 p-1 px-2 rounded-lg rotate-[-5deg] shadow-lg'>
        B.
      </div>
      <span className='tracking-tight'>BlogDiary</span>
    </div>
  )
}

export default Logo
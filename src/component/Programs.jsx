import React from 'react'

const Programs = () => {
  const programs = ["For Undergraduates", "For Young Professionals", "For Working Professionals", "For Corporates"];
  return (
    <div className='grid grid-cols-2 gap-4 w-full max-w-3xl mx-auto'>
      {
        programs.map((program) => {
          return (
            <div key={program} className='bg-gray-300/75 p-4 rounded-md shadow flex flex-col justify-between h-full flex-wrap'>
              <div className='text-gray-400 text-lg font-medium mb-3'>{program}</div>
              <div className='mt-auto'>
                <button className='bg-gradient-to-r from-blue-500 to-purple-500 text-white py-1 font-semibold px-4 rounded-md shadow-md hover:scale-105 transition duration-300 hover:text-cyan-300'>Explore</button>
              </div>
            </div>
          )
        })
      }
    </div>
  )
}

export default Programs
import React from 'react'
import Programs from './Programs.jsx'

const HomePage = () => {
  return (
    <div className='main gap-12 py-20 flex justify-center' >
      <div className="left">
        <div className='top space-y-5 text-lg' >
          <h1 className='font-bold text-5xl leading-[8vh] ' >Upskill. Upgrade. <br /> Uninterrupted.</h1>
          <h1 className='' >With NMIMS - India's leading NAAC A++ accredited University</h1>
        </div>
        <div className='bottom grid space-y-5' >
          <h1 className='font-semibold opacity-60 text-3xl' >Explore Programs</h1>
          <Programs/>
        </div>
        <div></div>
      </div>
      <div className="right">
        <img src="https://s3.ap-south-1.amazonaws.com/online.nmims.edu-v3/uploads/media/2025/7/26/media_1753527778049.jpg" className='w-[35vw]' alt="" />
      </div>
    </div>
  )
}

export default HomePage;
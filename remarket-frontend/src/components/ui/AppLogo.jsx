import React from 'react'
import { assets } from '../../assets/assets.js'

const AppLogo = () => {
  return (
    <div className='flex flex-row items-center gap-[11px]'>
      <img src={assets.app_icon} alt='Remarket Logo' className='w-[38px] h-[38.88px] object-contain'></img>
      <h2 className='text-secondary  w-[69px] h-[16px]items-center font-text'>ReMarket</h2>
    </div>
  )
} 

export default AppLogo

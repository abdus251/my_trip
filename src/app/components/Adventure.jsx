import Image from 'next/image'
import React from 'react'
import { PiCampfireThin } from 'react-icons/pi'
import { GiCampingTent, GiJeep } from 'react-icons/gi'
import { TbTrekking } from 'react-icons/tb'
import { FaPeoplePulling } from 'react-icons/fa6'

const Adventure = () => {
  return (
    <div className='px-4 md:px-8 lg:px-15  pt-20 md:pt-30 max-w-[1330px] mx-auto'>
      {/* Header */}
      <div className='text-center mb-10'>
        <h1 className='font-semibold text-3xl'>Adventure & Activity </h1>
        <p className='text-[16px] text-[#697488] mt-2'>
          These popular destinations have a lot to offer
        </p>
      </div>
      {/* TOUR TYPE CARD GRID */}
      <div className=' text-center grid grid-cols-1 gap-8 sm:mt-5 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 '>
        {/* TOUR TYPE 1 */}
        <div className='pb-6 group  bg-[#3554d1]/5 hover:bg-[#3554d1] transition text-center '>
          <GiCampingTent
            size={60}
            className='mt-16 items-center text-blue-600 flex mx-auto  group-hover:text-white transition'
          />
          <div className='text-center mt-10 group-hover:text-white'>
            <h1 className='font-semibold text-[18px] '>Camping</h1>
            <p className='text-[#697488] text-[15px] mt-3 group-hover:text-white'>
              5 Tours From 550$
            </p>
          </div>
        </div>
        {/* CARD 2 */}
        <div className='pb-6 group  bg-[#3554d1]/5 hover:bg-[#3554d1] transition text-center '>
          <TbTrekking
            size={60}
            className='mt-16 items-center text-blue-600 flex mx-auto  group-hover:text-white transition'
          />
          <div className='text-center mt-10 group-hover:text-white'>
            <h1 className='font-semibold text-[18px] '>Camping</h1>
            <p className='text-[#697488] text-[15px] mt-3 group-hover:text-white'>
              5 Tours From 550$
            </p>
          </div>
        </div>
        {/* CARD 3 */}
        <div className='pb-6 group  bg-[#3554d1]/5 hover:bg-[#3554d1] transition text-center '>
          <PiCampfireThin
            size={60}
            className='mt-16 items-center text-blue-600 flex mx-auto  group-hover:text-white transition'
          />
          <div className='text-center mt-10 group-hover:text-white'>
            <h1 className='font-semibold text-[18px] '>Camping</h1>
            <p className='text-[#697488] text-[15px] mt-3 group-hover:text-white'>
              5 Tours From 550$
            </p>
          </div>
        </div>
        {/* CARD 4 */}
        <div className='pb-6 group  bg-[#3554d1]/5 hover:bg-[#3554d1] transition text-center '>
          <GiJeep
            size={60}
            className='mt-16 items-center text-blue-600 flex mx-auto  group-hover:text-white transition'
          />
          <div className='text-center mt-10 group-hover:text-white'>
            <h1 className='font-semibold text-[18px] '>Camping</h1>
            <p className='text-[#697488] text-[15px] mt-3 group-hover:text-white'>
              5 Tours From 550$
            </p>
          </div>
        </div>
        {/* CARD 5 */}
        <div className='pb-6 group  bg-[#3554d1]/5 hover:bg-[#3554d1] transition text-center '>
          <FaPeoplePulling
            size={60}
            className='mt-16 items-center text-blue-600 flex mx-auto  group-hover:text-white transition'
          />
          <div className='text-center mt-12 group-hover:text-white'>
            <h1 className='font-semibold text-[18px] '>Camping</h1>
            <p className='text-[#697488] text-[15px] mt-3 group-hover:text-white'>
              5 Tours From 550$
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Adventure

import React from 'react'
import Container from './Container'
import Image from 'next/image'

const Inspiration = () => {
  return (
    <div className='px-4 md:px-8 lg:px-15'>
      <div className=' text-center'>
        <h1 className='md:text-center text-[30px] font-semibold  leading-10'>
          Get inspiration for Your next trip
        </h1>
        <p className='text-center text-[16px] text-[#697488] mt-3 mb-10 '>
          Interdum et malesuada fames
        </p>
      </div>
      {/* class="grid " */}
      <section className='grid grid-cols-1 gap-8 lg:grid-cols-2  pb-20 md:pb-30'>
        {/* Article 1 */}
        <div className='group cursor-pointer flex flex-col gap-8 lg:gap-8 md:flex-row md:items-center'>
          <div className='relative w-full aspect-square shrink-0 rounded md:max-w-62.5 overflow-hidden'>
            <Image
              src='/testimonial/whiteHill.png'
              alt='inspiration'
              fill
              className='h-full w-full object-cover transition-transform duration-300 group-hover:scale-105'
            />
          </div>
          <div className='group'>
            <p className='my-2 text-[#697488] leading-6.5 tracking-[0.02em]'>
              April 06, 2025
            </p>
            <h4 className='text-xs md:text-[22px] font-semibold lg:leading-10'>
              10 European ski destinations you should visit this winter
            </h4>
            <p className='mt-3 text-[15px] leading-6.5 tracking-[0.02em] text-[#697488]'>
              Ut enim ad minim veniam, quis nostrud exerc ullamco laboris nisi
              ut aliquip.
            </p>
          </div>
        </div>
        {/* Article 2 */}
        <div className='group cursor-pointer flex flex-col gap-8 lg:gap-8 md:flex-row md:items-center px-'>
          <div className='relative w-full aspect-square shrink-0 rounded md:max-w-62.5 overflow-hidden'>
            <Image
              src='/testimonial/greenHill.png'
              alt='inspiration'
              fill
              className='h-full w-full object-cover transition-transform duration-300 group-hover:scale-105'
            />
          </div>
          <div className='group '>
            <p className='my-2 text-[#697488] leading-6.5 tracking-[0.02em]'>
              April 06, 2025
            </p>
            <h1 className='text-lg md:text-[22px] font-semibold lg:leading-10'>
              Booking travel during Corona: good advice in an uncertain time
            </h1>
            <p className='mt-3 text-[15px] leading-6.5 tracking-[0.02em] text-[#697488]'>
              Ut enim ad minim veniam, quis nostrud exerc ullamco laboris nisi
              ut aliquip.
            </p>
          </div>
        </div>
      </section>
    </div>
  )
}

export default Inspiration

'use client'
import React from 'react'
import Container from './Container'
import Image from 'next/image'
import { Heart } from 'lucide-react'
import { AiFillStar } from 'react-icons/ai'
const Recommended = () => {
  return (
    <div className='pt-20 md:pt-30 px-4 md:px-8 lg:px-15'>
      {/* SECTION TITLE */}
      <div className='mb-10 text-center'>
        <h1 className='font-semibold text-3xl mx-auto'>Recommended Activity</h1>
        <p className='text-[16px] text-[#697488] mt-2 text-center mx-auto '>
          {' '}
          Interdum et malesuada fames ac ante ipsum
        </p>
      </div>

      {/* ACTIVITY CARDS */}
      <div className='grid grid-cols-1 max-w-332.5 mx-auto gap-8 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5'>
        {/* Card 1 */}
        <div className='group cursor-pointer relative'>
          {/* IMAGE */}
          <div className='relative w-full aspect-square overflow-hidden rounded-sm'>
            <Image
              src='/colorwater.png'
              alt='activity'
              fill
              className='object-cover transition-transform duration-300 group-hover:scale-110 pointer-events-none'
            />
          </div>

          {/* HEART ICON */}
          <button className='absolute top-3 right-4 z-10'>
            <span className='w-7 h-7 rounded-full bg-white flex items-center justify-center shadow hover:bg-blue-400 transition'>
              <Heart
                size={12}
                className='stroke-[#3554d1] hover:stroke-white transition'
              />
            </span>
          </button>

          {/* BADGE */}
          <div className='absolute top-5 left-0 z-20'>
            <span className='bg-[#051036] text-white text-xs px-4 py-1.5 font-medium shadow'>
              LIKELY TO SELL OUT*
            </span>
          </div>

          {/* TEXT — BELOW image */}
          <p className='text-[#697488] mt-2 text-sm'>6+ hours</p>
          <h3 className='font-medium text-base  decoration-transparent group-hover:decoration-black transition'>
            Golden Circle, Kerid Volcanic Crater, and Blue Lagoon Day Trip
          </h3>
          <p className='text-[#697488] mt-1 text-sm leading-tight'>
            Westminster Borough, London
          </p>
          <div className='flex justify-between items-center mt-2'>
            {/* Rating */}
            <div className='flex items-center gap-1'>
              <AiFillStar size={20} className='text-[#f8d448]' />
              <span className='font-semibold'>4.8</span>{' '}
              <span className='text-[#697488] text-sm'>94 reviews</span>
            </div>
            <div className='text-sm'>
              <span className='text-[#697488] mr-1'>From</span>
              <span className='text-base font-medium'>US$72</span>{' '}
            </div>
          </div>
        </div>

        {/* Card 2 */}
        <div className='group cursor-pointer relative'>
          <div className='relative aspect-square overflow-hidden rounded'>
            <div className='h-full overflow-hidden rounded'>
              <div className='overflow-hidden rounded'>
                <Image
                  src='/riding.png'
                  alt='activity'
                  fill
                  className='object-cover transition-transform duration-300 group-hover:scale-110'
                />
                <button className='absolute top-3 right-4 z-10'>
                  <span className='w-7 h-7 rounded-full bg-white flex items-center justify-center shadow hover:bg-blue-400 transition'>
                    <Heart
                      size={12}
                      className='stroke-[#3554d1] hover:stroke-white transition'
                    />
                  </span>
                </button>
              </div>

              <div className='overflow-hidden rounded'>
                <Image
                  src='/snaking.png'
                  alt='activity'
                  fill
                  className='object-cover transition-transform duration-500 group-hover:scale-110'
                />
              </div>

              <div className='overflow-hidden rounded'>
                <Image
                  src='/waterfall.png'
                  alt='activity'
                  fill
                  className='object-cover transition-transform duration-500 group-hover:scale-110'
                />
              </div>
            </div>
          </div>

          {/* TEXT — BELOW image */}
          <p className='text-[#697488] mt-2 text-sm'>6+ hours</p>
          <h3 className='font-medium text-base  decoration-transparent group-hover:decoration-black transition'>
            Edinburgh Sky to Sea Bike Tour by Manual or E-Bike
          </h3>
          <p className='text-[#697488] mt-1 text-sm leading-tight'>
            Westminster Borough, London
          </p>
          <div className='flex justify-between items-center mt-2'>
            {/* Rating */}
            <div className='flex items-center gap-1  '>
              <AiFillStar size={20} className='text-[#f8d448]' />
              <span className='font-semibold'>4.8</span>{' '}
              <span className='text-[#697488] text-sm'>94 reviews</span>
            </div>
            <div className='text-sm'>
              <span className='text-[#697488] mr-1'>From</span>
              <span className='text-base font-medium'>US$72</span>{' '}
            </div>
          </div>
        </div>

        {/* Card 3 */}
        <div className='group cursor-pointer'>
          {/* IMAGE BOX */}
          <div className='relative w-full aspect-square overflow-hidden rounded-sm'>
            <Image
              src='/snaking.png'
              alt='activity'
              fill
              className='object-cover transition-transform duration-300 group-hover:scale-110'
            />

            <button className='absolute top-3 right-4 z-10'>
              <span className='w-7 h-7 rounded-full bg-white flex items-center justify-center shadow hover:bg-blue-400 transition'>
                <Heart
                  size={12}
                  className='stroke-[#3554d1] hover:stroke-white transition'
                />
              </span>
            </button>
            {/* BADGE */}
            <div className='absolute top-5 left-0 z-20 uppercase'>
              <span className='bg-[#3554d1] rounded-r text-white text-xs px-4 py-1.5 font-medium shadow'>
                Best Seller
              </span>
            </div>
          </div>

          {/* TEXT — BELOW image */}
          <p className='text-[#697488] mt-2 text-sm'>6+ hours</p>
          <h3 className='font-medium text-base  decoration-transparent group-hover:decoration-black transition'>
            Golden Circle, Kerid Volcanic Crater, and Blue Lagoon Day Trip
          </h3>
          <p className='text-[#697488] mt-1 text-sm leading-tight'>
            Westminster Borough, London
          </p>
          <div className='flex justify-between items-center mt-2'>
            {/* Rating */}
            <div className='flex items-center gap-1  '>
              <AiFillStar size={20} className='text-[#f8d448]' />
              <span className='font-semibold'>4.8</span>{' '}
              <span className='text-[#697488] text-sm'>94 reviews</span>
            </div>
            <div className='text-sm'>
              <span className='text-[#697488] mr-1'>From</span>
              <span className='text-base font-medium'>US$72</span>{' '}
            </div>
          </div>
        </div>

        {/* Card 4 */}
        <div className='group cursor-pointer'>
          {/* IMAGE BOX */}
          <div className='relative w-full aspect-square overflow-hidden rounded-sm'>
            <Image
              src='/waterfall.png'
              alt='activity'
              fill
              className='object-cover transition-transform duration-300 group-hover:scale-110'
            />

            <button className='absolute top-3 right-4 z-10'>
              <span className='w-7 h-7 rounded-full bg-white flex items-center justify-center shadow hover:bg-blue-400 transition'>
                <Heart
                  size={12}
                  className='stroke-[#3554d1] hover:stroke-white transition'
                />
              </span>
            </button>
            {/* BADGE */}
            <div className='absolute top-5 left-0 z-20 uppercase'>
              <span className='bg-[#f8d448] rounded-r text-xs px-4 py-1.5 font-medium shadow'>
                Top rated
              </span>
            </div>
          </div>

          {/* TEXT — BELOW image */}
          <p className='text-[#697488] mt-2 text-sm'>6+ hours</p>
          <h3 className='font-medium text-base  decoration-transparent group-hover:decoration-black transition'>
            South Coast Full Day Tour by Minibus from Reykjavik
          </h3>
          <p className='text-[#697488] mt-1 text-sm leading-tight'>
            Westminster Borough, London
          </p>
          <div className='flex justify-between items-center mt-2'>
            {/* Rating */}
            <div className='flex items-center gap-1  '>
              <AiFillStar size={20} className='text-[#f8d448]' />
              <span className='font-semibold'>4.8</span>{' '}
              <span className='text-[#697488] text-sm'>94 reviews</span>
            </div>
            <div className='text-sm'>
              <span className='text-[#697488] mr-1'>From</span>
              <span className='text-base font-medium'>US$72</span>{' '}
            </div>
          </div>
        </div>

        {/* Card 5 */}
        <div className='group cursor-pointer relative'>
          {/* IMAGE */}
          <div className='relative w-full aspect-square overflow-hidden rounded-sm'>
            <Image
              src='/colorwater.png'
              alt='activity'
              fill
              className='object-cover transition-transform duration-300 group-hover:scale-110 pointer-events-none'
            />
          </div>

          {/* HEART ICON */}
          <button className='absolute top-3 right-4 z-10'>
            <span className='w-7 h-7 rounded-full bg-white flex items-center justify-center shadow hover:bg-blue-400 transition'>
              <Heart
                size={12}
                className='stroke-[#3554d1] hover:stroke-white transition'
              />
            </span>
          </button>

          {/* BADGE */}
          <div className='absolute top-5 left-0 z-20'>
            <span className='bg-[#051036] text-white text-xs px-4 py-1.5 font-medium shadow'>
              LIKELY TO SELL OUT*
            </span>
          </div>

          {/* TEXT — BELOW image */}
          <p className='text-[#697488] mt-2 text-sm'>6+ hours</p>
          <h3 className='font-medium text-base  decoration-transparent group-hover:decoration-black transition'>
            Golden Circle, Kerid Volcanic Crater, and Blue Lagoon Day Trip
          </h3>
          <p className='text-[#697488] mt-1 text-sm leading-tight'>
            Westminster Borough, London
          </p>
          <div className='flex justify-between items-center mt-2'>
            {/* Rating */}
            <div className='flex items-center gap-1  '>
              <AiFillStar size={20} className='text-[#f8d448]' />
              <span className='font-semibold'>4.8</span>{' '}
              <span className='text-[#697488] text-sm'>94 reviews</span>
            </div>
            <div className='text-sm'>
              <span className='text-[#697488] mr-1'>From</span>
              <span className='text-base font-medium'>US$72</span>{' '}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Recommended

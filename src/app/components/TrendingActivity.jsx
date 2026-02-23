'use client'

import Image from 'next/image'
import { Heart, Star } from 'lucide-react'
import { Swiper, SwiperSlide } from 'swiper/react'
import { Pagination } from 'swiper/modules'
import 'swiper/css'
import 'swiper/css/pagination'
import { useRef, useState } from 'react'

export default function TrendingActivity({ showTitle = true }) {
  const swiperRef = useRef(null)
  const [swiperReady, setSwiperReady] = useState(false) // track initialization

  return (
    <section className='px-4 md:px-8 lg:px-15'>
      {/* SECTION TITLE (OPTIONAL) */}
      {showTitle && (
        <div className='pt-20 md:pt-30  relative text-center mb-10 max-w-[1330px] mx-auto'>
          <h1 className='font-semibold text-[30px] text-[#051036]'>
            Trending Activity
          </h1>
          <p className='text-[16px] text-[#697488] mt-2'>
            Interdum et malesuada fames ac ante ipsum
          </p>
        </div>
      )}
      {/* ACTIVITY CARDS */}
      <div className='grid grid-cols-1 max-w-[1330px] mx-auto gap-8 sm:grid-cols-2 lg:grid-cols-4'>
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
          <button className='absolute top-3 right-4 z-30 '>
            <span className='w-7 h-7 rounded-full bg-white flex items-center justify-center shadow hover:bg-blue-400 transition'>
              <Heart
                size={12}
                className='stroke-[#3554d1] hover:stroke-white overflow-visible transition'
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
          <h3 className='font-semibold text-[18px] underline decoration-transparent group-hover:decoration-black transition'>
            Golden Circle, Kerid Volcanic Crater, and Blue Lagoon Day Trip
          </h3>
          <p className='text-[#697488] mt-1 text-sm leading-tight'>
            Westminster Borough, London
          </p>
          <div className='flex justify-between items-center mt-2'>
            {/* Rating */}
            <div className='flex items-center gap-1  '>
              <Image src='/stars.png' alt='rating' width={10} height={10} />
              <span className='font-semibold'>4.8</span>{' '}
              <span className='text-[#697488] text-sm'>94 reviews</span>
            </div>
            <div className='text-sm'>
              <span className='text-[#697488] mr-1'>From</span>
              <span className='text-base font-medium'>US$72</span>{' '}
            </div>
          </div>
        </div>

        {/* Swiper Card */}
        <div className='group cursor-pointer relative'>
          <div className='relative aspect-square overflow-hidden rounded'>
            <Swiper
              onSwiper={(swiper) => {
                swiperRef.current = swiper
                setSwiperReady(true)
              }}
              slidesPerView={1}
              pagination={{ clickable: true }}
              modules={[Pagination]}
              className='h-full overflow-hidden rounded' // 🔑 add overflow-hidden and rounded here too
            >
              <SwiperSlide className='overflow-hidden rounded'>
                {' '}
                {/* 🔑 each slide also overflow-hidden */}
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
              </SwiperSlide>

              <SwiperSlide className='overflow-hidden rounded'>
                <Image
                  src='/snaking.png'
                  alt='activity'
                  fill
                  className='object-cover transition-transform duration-500 group-hover:scale-110'
                />
              </SwiperSlide>

              <SwiperSlide className='overflow-hidden rounded'>
                <Image
                  src='/waterfall.png'
                  alt='activity'
                  fill
                  className='object-cover transition-transform duration-500 group-hover:scale-110'
                />
              </SwiperSlide>
            </Swiper>

            {/* Custom Buttons */}
            {swiperReady && (
              <>
                <button
                  onClick={() => swiperRef.current.slidePrev()}
                  className='absolute left-2 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-white shadow flex items-center justify-center opacity-0 group-hover:opacity-100 hover:bg-blue-400 hover:text-white transition z-20'
                >
                  ❮
                </button>
                <button
                  onClick={() => swiperRef.current.slideNext()}
                  className='absolute right-2 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-white shadow flex items-center justify-center opacity-0 group-hover:opacity-100 hover:bg-blue-400 hover:text-white transition z-20'
                >
                  ❯
                </button>
              </>
            )}
          </div>

          {/* TEXT — BELOW image */}
          <p className='text-[#697488] mt-2 text-sm'>6+ hours</p>
          <h3 className='font-semibold text-[18px] underline decoration-transparent group-hover:decoration-black transition'>
            Edinburgh Sky to Sea Bike Tour by Manual or E-Bike
          </h3>
          <p className='text-[#697488] mt-1 text-sm leading-tight'>
            Westminster Borough, London
          </p>
          <div className='flex justify-between items-center mt-2'>
            {/* Rating */}
            <div className='flex items-center gap-1  '>
              <Image src='/stars.png' alt='rating' width={10} height={10} />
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
          <h3 className='font-semibold text-[18px] underline decoration-transparent group-hover:decoration-black transition'>
            Golden Circle, Kerid Volcanic Crater, and Blue Lagoon Day Trip
          </h3>
          <p className='text-[#697488] mt-1 text-sm leading-tight'>
            Westminster Borough, London
          </p>
          <div className='flex justify-between items-center mt-2'>
            {/* Rating */}
            <div className='flex items-center gap-1  '>
              <Image src='/stars.png' alt='rating' width={10} height={10} />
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
          <h3 className='font-semibold text-[18px] underline decoration-transparent group-hover:decoration-black transition'>
            South Coast Full Day Tour by Minibus from Reykjavik
          </h3>
          <p className='text-[#697488] mt-1 text-sm leading-tight'>
            Westminster Borough, London
          </p>
          <div className='flex justify-between items-center mt-2'>
            {/* Rating */}
            <div className='flex items-center gap-1  '>
              <Image src='/stars.png' alt='rating' width={10} height={10} />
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
    </section>
  )
}

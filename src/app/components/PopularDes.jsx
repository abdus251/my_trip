'use client'

import Image from 'next/image'
import { Swiper, SwiperSlide } from 'swiper/react'
import { Scrollbar } from 'swiper/modules'
import 'swiper/css'
import 'swiper/css/scrollbar'
import { useRef } from 'react'
import { BsChevronLeft, BsChevronRight } from 'react-icons/bs'
import Link from 'next/link'
import { TfiArrowTopRight } from 'react-icons/tfi'

const cities = [
  { name: 'New York', image: '/popular/newyork.png' },
  { name: 'London', image: '/popular/london.png' },
  { name: 'Barcelona', image: '/popular/barcelona.png' },
  { name: 'Rome', image: '/popular/rome.png' },
  { name: 'Sydney', image: '/popular/sydney.png' },
]

const extendedCities = [...cities, ...cities.slice(0, 4)]

export default function PopularSlider() {
  const swiperRef = useRef(null)

  return (
    <div className='px-4 md:px-8 lg:px-15 pt-20 md:pb-30 max-w-[1330px] mx-auto'>
      {/* HEADER */}
      <div className='mb-10 relative'>
        <h1 className='text-3xl font-semibold'>Popular Destinations</h1>
        <p className='mt-2 text-base text-[#697488]'>
          These popular destinations have a lot to offer
        </p>

        <div className='hidden md:absolute md:top-0 md:right-0 md:flex'>
          <Link
            href='#'
            className='text-[16px] inline-flex items-center gap-3 rounded
        bg-blue-100/80 px-6 py-3 font-medium text-blue-600
        transition hover:bg-blue-600 hover:text-white'
          >
            View All Destinations1 <TfiArrowTopRight />
          </Link>
        </div>
      </div>

      {/* SWIPER WRAPPER */}
      <div className='relative'>
        {/* PREV BUTTON */}
        <button
          onClick={() => swiperRef.current?.slidePrev()}
          className='hidden sm:flex absolute -left-5 top-1/2 -translate-y-1/2 z-40
      w-11 h-11 rounded-full bg-white text-[#051036]
      items-center justify-center shadow cursor-pointer'
        >
          <BsChevronLeft size={20} />
        </button>

        {/* NEXT BUTTON */}
        <button
          onClick={() => swiperRef.current?.slideNext()}
          className='hidden sm:flex absolute right-10  top-1/2 -translate-y-1/2 z-40
      w-11 h-11 rounded-full bg-white text-[#051036]
      items-center justify-center shadow cursor-pointer'
        >
          <BsChevronRight size={20} />
        </button>

        {/* SLIDER */}
        <Swiper
          modules={[Scrollbar]}
          onSwiper={(swiper) => (swiperRef.current = swiper)}
          spaceBetween={15}
          slidesPerView={1.1}
          breakpoints={{
            668: { slidesPerView: 2.1 },
            1024: { slidesPerView: 3.1 },
            1280: { slidesPerView: 4.1 },
          }}
          scrollbar={{
            el: '.custom-scrollbar', // attach to external div
            draggable: true,
          }}
          className='overflow-visible'
        >
          {extendedCities.map((city, index) => (
            <SwiperSlide key={index}>
              <div className='group relative cursor-pointer'>
                <div className='relative aspect-[3/4] rounded overflow-hidden'>
                  <Image
                    src={city.image}
                    alt={city.name}
                    fill
                    className='object-cover'
                  />
                  <div className='absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition' />
                  <div className='absolute left-1/2 -translate-x-1/2 bottom-4 z-20 text-white transition-all duration-300 group-hover:bottom-24'>
                    <h3 className='text-xl md:text-[26px] font-semibold text-center'>
                      {city.name}
                    </h3>
                  </div>
                  <button className='absolute left-1/2 -translate-x-1/2 bottom-4 z-20 w-[85%] py-3 rounded bg-white text-sm font-medium text-[#051036] opacity-0 translate-y-4 group-hover:opacity-100 group-hover:translate-y-0 transition duration-300 hover:bg-[#3554d1] hover:text-white'>
                    Discover
                  </button>
                </div>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>

        {/* SCROLLBAR */}
        <div className='custom-scrollbar swiper-scrollbar mt-5 h-1 rounded-full bg-gray-200' />
      </div>

      {/* MOBILE CTA */}
      <div className='mt-6 flex md:hidden'>
        <Link
          href='#'
          className='inline-flex items-center gap-3 rounded-lg
      bg-blue-50 px-6 py-3 text-[16px] font-medium text-blue-600
      transition hover:bg-[#3554d1] hover:text-white'
        >
          View All Destinations <TfiArrowTopRight />
        </Link>
      </div>
    </div>
  )
}

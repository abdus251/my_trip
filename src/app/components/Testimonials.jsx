'use client'
import Image from 'next/image'
import React, { useState, useRef } from 'react'
import Container from './Container'
import { Swiper, SwiperSlide } from 'swiper/react'
import 'swiper/css'
import { Autoplay } from 'swiper/modules'

const testimonialsData = [
  {
    avatar: '/testimonial/image4.png',
    name: 'Ali Tufan',
    role: 'Product Manager, Apple Inc',
    comment:
      'Our family was traveling via bullet train between cities in Japan with our luggage - the location for this hotel made that so easy.',
  },
  {
    avatar: '/testimonial/image1.png',
    name: 'Sarah Khan',
    role: 'UI Designer, Google',
    comment:
      'Our family was traveling via bullet train between cities in Japan with our luggage - the location for this hotel made that so easy.',
  },
  {
    avatar: '/testimonial/image2.png',
    name: 'John Smith',
    role: 'Software Engineer, Microsoft',
    comment:
      'Our family was traveling via bullet train between cities in Japan with our luggage - the location for this hotel made that so easy.',
  },
  {
    avatar: '/testimonial/image3.png',
    name: 'David Lee',
    role: 'Marketing Head, Amazon',
    comment:
      'Our family was traveling via bullet train between cities in Japan with our luggage - the location for this hotel made that so easy.',
  },
  {
    avatar: '/testimonial/group.png',
    name: 'Emma Watson',
    role: 'Travel Blogger',
    comment:
      'Our family was traveling via bullet train between cities in Japan with our luggage - the location for this hotel made that so easy.',
  },
]

const Testimonials = () => {
  const [active, setActive] = useState(0)
  const swiperRef = useRef(null)

  return (
    <div className='w-full bg-[#F5F5F5] mt-20 px-2 md:px-4 xl:px-50'>
      <Container className='pt-20 pb-10 overflow-hidden'>
        <h1 className='text-center pb-2 text-3xl font-semibold'>
          Testimonials
        </h1>
        <p className='text-[#697488] text-[16px] font-normal text-center'>
          Interdum et malesuada fames ac ante ipsum
        </p>

        {/* SLIDER */}
        <div className='text-[#051036] leading-relaxed text-center font-semibold text-xl md:text-2xl pb-10'>
          <Swiper
            modules={[Autoplay]}
            onSwiper={(swiper) => (swiperRef.current = swiper)}
            onSlideChange={(swiper) => setActive(swiper.realIndex)}
            autoplay={{
              delay: 4000,
              disableOnInteraction: false,
            }}
            loop
            autoHeight
            className='overflow-hidden'
          >
            {testimonialsData.map((item, index) => (
              <SwiperSlide
                key={index}
                className='flex flex-col items-center justify-center text-center px-4 mx-auto'
              >
                <Image
                  src='/inverted.png'
                  alt='quote'
                  width={48}
                  height={48}
                  className='my-10 mx-auto'
                />

                <p className='max-w-3xl mx-auto'>&quot;{item.comment}&quot;</p>

                <h3 className='mt-10 text-[15px] font-semibold'>{item.name}</h3>

                <p className='text-[#697488] text-sm mt-1'>{item.role}</p>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>

        {/* AVATARS */}
        <div className='my-10 px-3 md:px-0  flex flex-wrap items-center justify-center gap-8 lg:mt-20 lg:gap-12'>
          {testimonialsData.map((item, index) => (
            <div
              key={index}
              onClick={() => {
                setActive(index)
                swiperRef.current?.slideToLoop(index)
              }}
              className={`w-20 h-20 rounded-full flex items-center justify-center cursor-pointer transition-all duration-300
  ${
    active === index
      ? 'ring-2 ring-[#051036] ring-offset-3 ring-offset-white scale-110'
      : ''
  }`}
            >
              <Image
                src={item.avatar}
                alt={item.name}
                width={80}
                height={80}
                className='rounded-full'
              />
            </div>
          ))}
        </div>
      </Container>
    </div>
  )
}

export default Testimonials

'use client'

import { Search } from 'lucide-react'
import Image from 'next/image'
import { useState } from 'react'
import { DateRange } from 'react-date-range'
import { format } from 'date-fns'
import { useEffect, useRef } from 'react'
import 'react-date-range/dist/styles.css'
import 'react-date-range/dist/theme/default.css'
import LocationSearch from './LocationSearch'
import GuestSelector from './GuestSelector'
import DatePicker from './DatePicker'

const Banner = () => {
  const [open, setOpen] = useState(false)
  const locationRef = useRef(null)
  // Destinations
  const [destination, setDestination] = useState('Where aue you going?')

  /* Date Picker */
  const [openCalendar, setOpenCalendar] = useState(false)
  const [range, setRange] = useState([
    {
      startDate: null,
      endDate: null,
      key: 'selection',
    },
  ])

  /* Activities */
  const activities = ['Camping', 'Nightlife', 'Hiking', 'Beach']
  const [selectedActivities, setSelectedActivities] = useState([
    'Camping',
    'Nightlife',
  ])

  const toggleActivity = (item) => {
    setSelectedActivities((prev) =>
      prev.includes(item) ? prev.filter((a) => a !== item) : [...prev, item],
    )
  }

  const { startDate, endDate } = range
  const [showCalendar, setShowCalendar] = useState(false)

  return (
    // banner section
    <section className='w-full px-4'>
      {/* HERO */}
      <div
        className='relative min-h-screen bg-cover bg-center flex items-center'
        style={{ backgroundImage: "url('/bgimage.png')" }}
      >
        <div className='relative max-w-[1330px] mb-20 lg:mb-0 lg:mx-auto px-4 text-white w-full'>
          <div className='flex mb-10 flex-col items-center text-center gap-6'>
            <h1 className='pt-30 lg:pt-50 text-3xl sm:text-4xl md:text-6xl leading-tight font-semibold'>
              The World is Waiting For You
            </h1>
            <p className='mb-5'>Discover amazing places at exclusive deals.</p>

            {/* SEARCH BAR or TABLE */}
            <div
              className=' lg:mx-auto lg:max-w-225 w-full sm:w-[75%] lg:w-full bg-white text-black rounded lg:rounded-[60px] relative grid grid-cols-1
    lg:flex lg:items-center lg:gap-0 p-4 lg:p-0
    lg:h-20 gap-4 border
  '
            >
              {/* Destination */}
              <div className='relative w-full flex-1 lg:ml-9 lg:mr-20'>
                <h3 className='font-semibold text-[15px] text-[#051036] text-left'>
                  Location
                </h3>
                <LocationSearch
                  destination={destination}
                  setDestination={setDestination}
                />
              </div>

              <div className='hidden lg:block h-10 w-px bg-[#DADFE6]' />
              {/* DATE PICKER */}
              <div className='relative w-full flex-1 border-y lg:border-y-0 py-4 lg:py-0 border-[#DADFE6] lg:pl-8 text-left'>
                <button
                  type='button'
                  onClick={() => setOpenCalendar((prev) => !prev)}
                  className='w-full text-left'
                >
                  <h3 className='font-semibold text-[15px] text-[#051036] cursor-pointer'>
                    Check in - Check out
                  </h3>

                  <p className='text-[#697488] text-[15px]'>
                    {startDate && endDate
                      ? `${format(startDate, 'dd MMM')} - ${format(
                          endDate,
                          'dd MMM',
                        )}`
                      : 'Select dates'}
                  </p>
                </button>
                {/* CALENDAR DROPDOWN */}
                {openCalendar && (
                  <div
                    className='
      absolute left-1/2 lg:left-0 top-full  mt-5 lg:ml-20  z-50
      w-[80vw]
      sm:w-[70vw]
      lg:max-w-[730px]
      -translate-x-1/2
    '
                  >
                    <div className='bg-white rounded'>
                      <DatePicker
                        range={range}
                        setRange={setRange}
                        onClose={() => setOpenCalendar(false)}
                      />
                    </div>
                  </div>
                )}
              </div>

              {/* GUESTS */}
              <GuestSelector />

              {/* Search */}
              <button
                className='
    w-full lg:w-36
    h-12
    bg-[#3554D1] hover:bg-blue-950
    rounded lg:rounded-full
    text-white
    flex items-center justify-center gap-2
    lg:mr-3
    mt-2 lg:mt-0 py-8 lg:py-0 
  '
              >
                <Search size={20} />
                <span className='text-[15px]'>Search</span>
              </button>
            </div>
          </div>
        </div>
      </div>
      {/* CARDS SECTION */}
      <section className='bg-[#f5f5f5] px-4 md:px-10 xl:px-12 grid grid-cols-1  md:grid-cols-2 lg:grid-cols-3 gap-8 justify-center items-center py-16 md:py-20'>
        {/* BEST PRICE */}
        <div className='max-w-[1330px] mx-auto  flex gap-5'>
          <div className='w-[50px] h-[50px] relative  flex-shrink-0'>
            <Image
              src='/security.png'
              alt='logo'
              fill
              className='object-contain'
            />
          </div>

          <div>
            {' '}
            <h1 className='text-lg font-medium'>Best Price Guarantee</h1>
            <p className='mt-2.5 text-[15px] text-[#697488]  '>
              Lorem ipsum dolor sit amet, consectetur adipiscing elit.
            </p>
          </div>
        </div>
        {/* EASY & QUICK */}
        <div className='max-w-[1330px] mx-auto flex gap-5'>
          <div className='w-[50px] h-[50px] relative  flex-shrink-0'>
            <Image src='/page-speed.png' width={50} height={50} alt='logo' />
          </div>
          <div>
            {' '}
            <h1 className='text-lg font-medium'>Easy & Quick Booking</h1>
            <p className='mt-2.5 text-[15px] text-[#697488] '>
              Lorem ipsum dolor sit amet, consectetur adipiscing elit.
            </p>
          </div>
        </div>
        {/* CUSTOMER CARE */}
        <div className='max-w-[1330px] mx-auto flex gap-5'>
          <div className='w-[50px] h-[50px] relative  flex-shrink-0'>
            <Image src='/customer.png' width={50} height={50} alt='logo' />
          </div>
          <div>
            {' '}
            <h1 className='text-lg font-medium'>Customer Care 24/7</h1>
            <p className='mt-2.5 text-[15px] text-[#697488] '>
              Lorem ipsum dolor sit amet, consectetur adipiscing elit.
            </p>
          </div>
        </div>
      </section>
    </section>
  )
}

export default Banner

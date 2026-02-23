'use client'
import Image from 'next/image'
import { FaApple, FaFacebookF, FaGooglePlay, FaInstagram } from 'react-icons/fa'
import { BiDollar } from 'react-icons/bi'

import { Globe } from 'lucide-react'
import Link from 'next/link'
const Footer = () => {
  return (
    <div className='grid grid-cols-1 pt-16 md:grid-cols-2 lg:grid-cols-6 bg-[#0D2857] text-white px-4 md:px-8 lg:px-12 lg:gap-10'>
      <aside className='md:col-span-3'>
        {/* Logo */}
        <div className='flex items-center gap-3'>
          <div className='w-8 h-8 rounded-xl bg-white flex items-center justify-center'>
            <Image src='/airballoon.png' alt='logo' width={16} height={16} />
          </div>
          <span className='text-[16px] font-semibold'>GoTrip</span>
        </div>
        <div className='flex flex-col sm:flex-row  flex-wrap  gap-10  '>
          <div>
            <p className='text-sm pt-7'>Toll Free Customer Care</p>
            <a
              href='tel:+1 123 456 7890'
              className=' mt-2 inline-block text-lg font-medium hover:underline whitespace-nowrap'
            >
              +(1) 123 456 7890
            </a>
          </div>
          <div className='md:mt-7'>
            <p className='text-sm whitespace-nowrap'>Need live support?</p>
            <a
              href='mailto:hi@gotrip.com'
              className='mt-2 inline-block text-lg font-medium hover:underline'
            >
              hi@gotrip.com
            </a>
          </div>
        </div>
        <h5 className='mt-10 text-base leading-tight font-medium whitespace-nowrap'>
          Your all-in-one travel app{' '}
        </h5>
        {/* App Download Btn */}
        <div className='mt-15'>
          <div className='flex flex-wrap gap-5 whitespace-nowrap'>
            <a
              href='#'
              className='inline-flex w-42 h-14 items-center rounded bg-white/10 px-5 transition-colors duration-300 hover:bg-white/15'
            >
              <FaApple size={22} />
              <div className='ml-4 text-sm leading-tight'>
                Download on <br />
                Apple Store
              </div>
            </a>

            <a
              href='#'
              className='inline-flex w-42 h-14 items-center rounded bg-white/10 px-5 transition-colors duration-300 hover:bg-white/15'
            >
              <FaGooglePlay size={22} />
              <div className='ml-4 text-sm leading-tight'>
                Get it on <br />
                Google Play
              </div>
            </a>
          </div>
        </div>
        {/* Social Media  */}
        <div className='mt-15 mb-10'>
          <h5 className='mb-2.5 text-base whitespace-nowrap font-medium'>
            Follow us on social media
          </h5>
          <div className='flex items-center gap-1'>
            <a
              href='#'
              className='flex size-10 items-center justify-center rounded-full text-sm duration-300 hover:bg-white/10'
            >
              <i>
                <FaFacebookF size={14} />
              </i>
            </a>
            <a
              href='#'
              className='flex size-10 items-center justify-center rounded-full text-sm duration-300 hover:bg-white/10'
            >
              <i>
                <Image
                  src='/twitter.png'
                  alt='twitter'
                  width={14}
                  height={14}
                />
              </i>
            </a>
            <a
              href='#'
              className='flex size-10 items-center justify-center rounded-full text-sm duration-300 hover:bg-white/10'
            >
              <i>
                <FaInstagram size={14} />
              </i>
            </a>
            <a
              href='#'
              className='flex size-10 items-center justify-center rounded-full text-sm duration-300 hover:bg-white/10'
            >
              <i>
                <Image src='/linked.png' alt='linked' width={14} height={14} />
                {/* <FaLinkedin size={24} /> */}
              </i>
            </a>
          </div>
        </div>
      </aside>
      {/* Subscribe form */}
      <div className='col-span-3'>
        <h5 className='mb-4 text-base font-medium'>Get Updates & More</h5>
        <div className='relative flex items-center justify-end pb-8'>
          <input
            type='email'
            placeholder='Your Email'
            className='w-full rounded bg-white px-3 md:px-5 py-4 outline-none text-black placeholder-current h-17.5'
          />
          <button className='absolute right-0 h-full px-5 text-black hover:text-blue-500 text-[15px] font-medium underline duration-300 cursor-pointer'>
            Subscribe
          </button>
        </div>

        <nav className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 lg:justify-around lg:gap-10'>
          {/* COMPANY */}
          <div>
            <ul className='space-y-3'>
              <h5 className='my-5.5 text-base font-medium'>Company</h5>
              <li>
                <button
                  onClick={() =>
                    window.scrollTo({ top: 0, behavior: 'smooth' })
                  }
                  className='link link-hover text-[15px] duration-300'
                >
                  About Us
                </button>
              </li>
              <li>
                <button
                  onClick={() =>
                    window.scrollTo({ top: 0, behavior: 'smooth' })
                  }
                  className='link link-hover text-[15px] duration-300'
                >
                  Careers
                </button>
              </li>
              <li>
                <button
                  onClick={() =>
                    window.scrollTo({ top: 0, behavior: 'smooth' })
                  }
                  className='link link-hover text-[15px] duration-300'
                >
                  Blog
                </button>
              </li>
              <li>
                <button
                  onClick={() =>
                    window.scrollTo({ top: 0, behavior: 'smooth' })
                  }
                  className='link link-hover text-[15px] duration-300'
                >
                  Press
                </button>
              </li>
              <li>
                <button
                  onClick={() =>
                    window.scrollTo({ top: 0, behavior: 'smooth' })
                  }
                  className='link link-hover text-[15px] duration-300'
                >
                  Gift Cards
                </button>
              </li>
              <li>
                <button
                  onClick={() =>
                    window.scrollTo({ top: 0, behavior: 'smooth' })
                  }
                  className='link link-hover text-[15px] duration-300'
                >
                  Magazine
                </button>
              </li>
            </ul>
          </div>
          {/* SUPPORT */}
          <div>
            <ul className='space-y-3'>
              <h5 className='my-5.5 text-base font-medium'>Support</h5>
              <li>
                <button
                  onClick={() =>
                    window.scrollTo({ top: 0, behavior: 'smooth' })
                  }
                  className='link link-hover text-[15px] duration-300'
                >
                  Contact
                </button>
              </li>
              <li>
                <button
                  onClick={() =>
                    window.scrollTo({ top: 0, behavior: 'smooth' })
                  }
                  className='link link-hover text-[15px] duration-300'
                >
                  Legal Notice
                </button>
              </li>
              <li>
                <button
                  onClick={() =>
                    window.scrollTo({ top: 0, behavior: 'smooth' })
                  }
                  className='link link-hover text-[15px] duration-300'
                >
                  Privacy Policy
                </button>
              </li>
              <li>
                <button
                  onClick={() =>
                    window.scrollTo({ top: 0, behavior: 'smooth' })
                  }
                  className='link link-hover text-[15px] duration-300'
                >
                  Terms and Conditions
                </button>
              </li>
              <li>
                <button
                  onClick={() =>
                    window.scrollTo({ top: 0, behavior: 'smooth' })
                  }
                  className='link link-hover text-[15px] duration-300'
                >
                  Site Map
                </button>
              </li>
            </ul>
          </div>
          {/* OTHER SERVICES */}
          <div className='pb-10'>
            <ul className='space-y-3 pb-5 md:pb-0 md:pt'>
              <h5 className='my-5.5 text-base font-medium'>Other Services</h5>
              <li>
                <button
                  onClick={() =>
                    window.scrollTo({ top: 0, behavior: 'smooth' })
                  }
                  className='link link-hover text-[15px] duration-300'
                >
                  Car hire
                </button>
              </li>
              <li>
                <button
                  onClick={() =>
                    window.scrollTo({ top: 0, behavior: 'smooth' })
                  }
                  className='link link-hover text-[15px] duration-300'
                >
                  Activity Finder
                </button>
              </li>
              <li>
                <button
                  onClick={() =>
                    window.scrollTo({ top: 0, behavior: 'smooth' })
                  }
                  className='link link-hover text-[15px] duration-300'
                >
                  Tour List
                </button>
              </li>
              <li>
                <button
                  onClick={() =>
                    window.scrollTo({ top: 0, behavior: 'smooth' })
                  }
                  className='link link-hover text-[15px] duration-300'
                >
                  Fight Finder
                </button>
              </li>
              <li>
                <button
                  onClick={() =>
                    window.scrollTo({ top: 0, behavior: 'smooth' })
                  }
                  className='link link-hover text-[15px] duration-300'
                >
                  Cruise Ticket
                </button>
              </li>
              <li>
                <button
                  onClick={() =>
                    window.scrollTo({ top: 0, behavior: 'smooth' })
                  }
                  className='link link-hover text-[15px] duration-300'
                >
                  Holiday Rental
                </button>
              </li>
              <li>
                <button
                  onClick={() =>
                    window.scrollTo({ top: 0, behavior: 'smooth' })
                  }
                  className='link link-hover text-[15px] duration-300  '
                >
                  Travel Agents
                </button>
              </li>
            </ul>
          </div>
        </nav>
      </div>
      {/* Footer bottom bar */}
      <div className='col-span-full border-t border-white/15  pt-5  pb-5'>
        <div className='flex flex-col gap-4 md:flex-row md:items-center text-sm'>
          {/* Copyright */}
          <div className='whitespace-nowrap'>
            © <span>{new Date().getFullYear()}</span> GoTrip LLC. All rights
            reserved.
          </div>

          {/* Links */}
          <div className='flex gap-4'>
            <a
              href='#'
              className='flex items-center hover:underline duration-300'
            >
              <span className='mr-2.5 h-1 w-1 rounded-full bg-white'></span>
              Privacy
            </a>

            <a
              href='#'
              className='flex items-center hover:underline duration-300'
            >
              <span className='mr-2.5 h-1 w-1 rounded-full bg-white'></span>
              Terms
            </a>

            <a
              href='#'
              className='flex items-center hover:underline duration-300'
            >
              <span className='mr-2.5 h-1 w-1 rounded-full bg-white'></span>
              Site Map
            </a>
          </div>
          {/* Right: Language and Currency */}
          <div className='md:ml-auto'>
            <div className='flex items-center gap-2.5'>
              <button className='relative flex items-center gap-2.5 text-sm font-medium duration-300'>
                <i>
                  <Globe />
                </i>
                <p className='underline cursor-pointer'>English</p>
              </button>
              <i>
                <BiDollar size={16} />
              </i>
              <p className='underline cursor-pointer'> USD</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Footer

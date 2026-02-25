'use client'
import Image from 'next/image'
import Link from 'next/link'
import { useState } from 'react'
import { TbMenu, TbX } from 'react-icons/tb'
import { LuCircleUserRound } from 'react-icons/lu'
import { RiArrowDownSFill } from 'react-icons/ri'

export default function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [openSubMenu, setOpenSubMenu] = useState(null)

  const menuItems = [
    { name: 'Home' },
    {
      name: 'Categories',
      children: ['Adventure', 'Beach', 'Mountain'],
    },
    { name: 'Destination' },
    { name: 'Blog' },
    {
      name: 'Pages',
      children: ['About', 'FAQ', 'Pricing'],
    },
    { name: 'Dashboard' },
    { name: 'Contact' },
  ]

  return (
    <header className='absolute top-0 left-0 right-0 z-50 py-5 px-8 md:px-14 lg:px-16'>
      <nav className='flex items-center justify-between text-white max-w-[1400px] mx-auto'>
        {/* LOGO */}
        <div className='flex items-center gap-4'>
          <Link
            href='/'
            className='w-12 h-12 rounded-[22px] bg-white flex items-center justify-center'
          >
            <Image src='/airballoon.png' alt='logo' width={24} height={24} />
          </Link>

          <Link href='/' className='text-[26px] font-semibold'>
            GoTrip
          </Link>
        </div>

        {/* DESKTOP MENU */}
        <ul className='hidden xl:flex xl:ml-5 items-center gap-6 flex-1 justify-center'>
          {[
            { name: 'Home' },
            {
              name: 'Categories',
              children: ['Adventure', 'Beach', 'Mountain'],
            },
            { name: 'Destination' },
            { name: 'Blog' },
            {
              name: 'Pages',
              children: ['About', 'FAQ', 'Pricing'],
            },
            { name: 'Dashboard' },
            { name: 'Contact' },
          ].map((item) => (
            <li key={item.name} className='relative group'>
              {/* MAIN ITEM */}
              <Link
                href='#'
                className='flex items-center gap-1 text-white hover:text-blue-400 transition-colors'
              >
                {item.name}

                {/* Arrow only if dropdown exists */}
                {item.children && (
                  <RiArrowDownSFill className='text-xl transition-transform duration-300 hover:rotate-180' />
                )}
              </Link>

              {/* DROPDOWN */}
              {item.children && (
                <ul
                  className='
            absolute left-0 top-full mt-3
            min-w-[180px]
            bg-white text-[#051036]
            rounded-md shadow-lg
            opacity-0 invisible
            group-hover:opacity-100 group-hover:visible
            transition-all duration-300
          '
                >
                  {item.children.map((sub) => (
                    <li key={sub}>
                      <Link
                        href='#'
                        className='block px-4 py-2 hover:bg-blue-50 hover:text-blue-500'
                      >
                        {sub}
                      </Link>
                    </li>
                  ))}
                </ul>
              )}
            </li>
          ))}
        </ul>

        {/* DESKTOP ACTIONS */}
        <div className='hidden w-full md:flex md:justify-end md:pr-10 xl:pr-0 gap-5'>
          <button className='h-12 px-8 bg-white text-[#051036] rounded-sm text-sm hover:bg-[#3554D1] hover:text-white cursor-pointer'>
            Become An Expert
          </button>

          <button className='h-12 px-8 border border-white rounded-sm text-sm hover:bg-white hover:text-[#3554D1] cursor-pointer'>
            Sign In / Register
          </button>
        </div>

        {/* MOBILE BUTTON */}
        <button
          onClick={() => setIsMenuOpen(true)}
          className='xl:hidden ml-auto text-3xl text-white flex items-center gap-3'
        >
          <LuCircleUserRound size={23} className='cursor-pointer' />
          <TbMenu className='cursor-pointer' />
        </button>

        {/* MOBILE MENU */}
        <div
          className={`fixed top-0 right-0 h-screen w-[85%] bg-[#0D2857] z-50 p-6
        transition-transform duration-300
        ${isMenuOpen ? 'translate-x-0' : 'translate-x-full'}`}
        >
          {/* MOBILE HEADER */}
          <div className='flex items-center justify-between mb-4 cursor-pointer'>
            <p className='text-lg font-semibold text-white'>Main Menu</p>
            <button onClick={() => setIsMenuOpen(false)}>
              <TbX className='text-3xl text-white/60 hover:text-white cursor-pointer' />
            </button>
          </div>
          <div className='h-px bg-white/20 mb-6' />

          {/* MOBILE ITEMS */}
          <ul className='flex flex-col gap-6 text-[15px] font-semibold'>
            {menuItems.map((item) => (
              <li key={item.name}>
                <div
                  className='flex items-center justify-between text-white cursor-pointer'
                  onClick={() => {
                    if (item.children) {
                      setOpenSubMenu(
                        openSubMenu === item.name ? null : item.name,
                      )
                    } else {
                      setIsMenuOpen(false)
                    }
                  }}
                >
                  <span className='hover:text-blue-400'>{item.name}</span>

                  {item.children && (
                    <RiArrowDownSFill className='text-2xl transition-transform duration-300 hover:rotate-180' />
                  )}
                </div>

                {/* SUBMENU */}
                {item.children && openSubMenu === item.name && (
                  <ul className='mt-3 ml-4 flex flex-col gap-3'>
                    {item.children.map((sub) => (
                      <li key={sub}>
                        <Link
                          href='#'
                          onClick={() => setIsMenuOpen(false)}
                          className='text-white/80 hover:text-blue-400'
                        >
                          {sub}
                        </Link>
                      </li>
                    ))}
                  </ul>
                )}
              </li>
            ))}
          </ul>
        </div>

        {/* OVERLAY */}
        {isMenuOpen && (
          <div
            onClick={() => setIsMenuOpen(false)}
            className='fixed inset-0 bg-black/40 z-40'
          />
        )}
      </nav>
    </header>
  )
}

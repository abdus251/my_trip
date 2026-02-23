'use client'

import { Minus, Plus } from 'lucide-react'
import { useState, useRef, useEffect } from 'react'

export default function GuestSelector() {
  const [open, setOpen] = useState(false)
  const [adults, setAdults] = useState(2)
  const [children, setChildren] = useState(1)
  const [rooms, setRooms] = useState(1)

  const ref = useRef(null)

  // Close dropdown on outside click
  useEffect(() => {
    function handleClickOutside(e) {
      if (ref.current && !ref.current.contains(e.target)) {
        setOpen(false)
      }
    }
    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [])

  return (
    <div
      ref={ref}
      className='relative flex-1 text-left lg:border-l border-[#D4E1F4] lg:pl-8'
    >
      <button onClick={() => setOpen(!open)} className='w-full text-left'>
        <h3 className='font-semibold text-[15px] text-[#051036]'>Guests</h3>
        <p className='text-[#697488] text-[15px]'>
          {adults} adults · {children} children · {rooms} room
          {rooms > 1 ? 's' : ''}
        </p>
      </button>

      {open && (
        <div className='absolute top-full left-0 w-full sm:w-[420px] lg:w-[460px] lg:left-0  lg:mt-4  max-w-[700px] lg:w-[400px] bg-white shadow-xl rounded p-8 z-50'>
          {/* Adults */}
          <div className='flex justify-between items-center mb-3'>
            <span className='font-medium'>Adults</span>
            <div className='flex items-center gap-4'>
              <button
                className='w-9.5 h-9.5 bg-white rounded border border-blue-500 flex items-center justify-center'
                onClick={() => setAdults((prev) => Math.max(1, prev - 1))}
              >
                <Minus className='text-blue-500' size={16} />
              </button>
              <span>{adults}</span>
              <button
                className='w-9.5 h-9.5 bg-white border border-blue-500 rounded flex items-center justify-center'
                onClick={() => setAdults((prev) => prev + 1)}
              >
                <Plus className='text-blue-500' size={16} />
              </button>
            </div>
          </div>

          {/* Children */}
          <div className='flex justify-between items-center mb-3'>
            <span className='font-medium'>Children</span>
            <div className='flex items-center gap-4'>
              <button
                className='w-9.5 h-9.5 bg-white rounded border border-blue-500 flex items-center justify-center'
                onClick={() => setChildren((prev) => Math.max(0, prev - 1))}
              >
                <Minus className='text-blue-500' size={16} />
              </button>
              <span>{children}</span>
              <button
                className='w-9.5 h-9.5 bg-white rounded border border-blue-500 flex items-center justify-center'
                onClick={() => setChildren((prev) => prev + 1)}
              >
                <Plus className='text-blue-500' size={16} />
              </button>
            </div>
          </div>

          {/* Rooms */}
          <div className='flex justify-between items-center'>
            <span className='font-medium'>Rooms</span>
            <div className='flex items-center gap-4'>
              <button
                className='w-9.5 h-9.5 bg-white rounded border border-blue-500 flex items-center justify-center'
                onClick={() => setRooms((prev) => Math.max(1, prev - 1))}
              >
                <Minus className='text-blue-500' size={16} />
              </button>
              <span>{rooms}</span>
              <button
                className='w-9.5 h-9.5 bg-white rounded border border-blue-500 flex items-center justify-center'
                onClick={() => setRooms((prev) => prev + 1)}
              >
                <Plus className='text-blue-500' size={16} />
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

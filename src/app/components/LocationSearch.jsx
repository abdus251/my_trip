'use client'
import { useState } from 'react'
import { MapPin } from 'lucide-react'
import { useEffect, useRef } from 'react'

const locations = [
  { city: 'London', country: 'United Kingdom' },
  { city: 'Paris', country: 'France' },
  { city: 'New York', country: 'United States' },
  { city: 'Tokyo', country: 'Japan' },
  { city: 'Bangkok', country: 'Thailand' },
  { city: 'Dubai', country: 'UAE' },
  { city: 'Dhaka', country: 'Bangladesh' },
]

export default function LocationSearch({ destination, setDestination }) {
  const locationRef = useRef(null)
  const [query, setQuery] = useState('')
  const [open, setOpen] = useState(false)
  const [activeIndex, setActiveIndex] = useState(-1)

  const filtered = locations.filter((item) =>
    `${item.city} ${item.country}`.toLowerCase().includes(query.toLowerCase()),
  )

  useEffect(() => {
    function handleClickOutside(e) {
      if (locationRef.current && !locationRef.current.contains(e.target)) {
        setOpen(false)
      }
    }

    document.addEventListener('mousedown', handleClickOutside)

    return () => {
      document.removeEventListener('mousedown', handleClickOutside)
    }
  }, [])

  const selectItem = (index) => {
    setQuery(`${filtered[index].city}, ${filtered[index].country}`)
    setOpen(false)
    setActiveIndex(-1)
  }

  return (
    <div ref={locationRef} className='relative w-full'>
      <input
        placeholder='Where are you going?'
        className='outline-none w-full text-[15px] text-[#697488]'
        value={query}
        onFocus={() => setOpen(true)}
        onChange={(e) => {
          setQuery(e.target.value)
          setOpen(true)
          setActiveIndex(-1)
        }}
        onKeyDown={(e) => {
          if (e.key === 'ArrowDown') {
            e.preventDefault()
            setActiveIndex((prev) =>
              prev < filtered.length - 1 ? prev + 1 : prev,
            )
          }

          if (e.key === 'ArrowUp') {
            e.preventDefault()
            setActiveIndex((prev) => (prev > 0 ? prev - 1 : 0))
          }

          if (e.key === 'Enter') {
            e.preventDefault()
            if (filtered.length > 0) {
              selectItem(activeIndex >= 0 ? activeIndex : 0)
            }
          }

          if (e.key === 'Escape') {
            setOpen(false)
          }
        }}
      />

      {/* Dropdown */}
      {open && (
        <ul className='absolute top-full -left-5 w-[395px] lg:min-w-[520px] bg-white shadow-lg rounded mt-5 z-50'>
          {filtered.map((item, index) => (
            <li
              key={index}
              className='px-8 py-3 flex gap-3 hover:bg-gray-100 cursor-pointer'
              onClick={() => {
                const value = `${item.city}, ${item.country}`
                setQuery(value)
                setDestination(value)
                setOpen(false)
              }}
            >
              {/* Icon */}
              <MapPin size={18} className='mt-1 text-[#697488]' />

              {/* Text */}
              <div className='text-left'>
                <p className='text-[#051036] font-medium'>{item.city}</p>
                <p className='text-sm text-[#697488]'>{item.country}</p>
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}

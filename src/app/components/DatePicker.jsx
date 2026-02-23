'use client'

import { useState } from 'react'
import {
  addMonths,
  subMonths,
  startOfMonth,
  endOfMonth,
  startOfWeek,
  endOfWeek,
  addDays,
  isBefore,
  isSameDay,
  format,
} from 'date-fns'
import { BsChevronLeft } from 'react-icons/bs'
import { BsChevronRight } from 'react-icons/bs'

const WEEK_DAYS = ['Su', 'Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa']

export default function DatePicker({ range, setRange, onClose }) {
  const [currentMonth, setCurrentMonth] = useState(new Date())

  /* ---------------- month navigation ---------------- */
  const prevMonth = () => setCurrentMonth((m) => subMonths(m, 1))
  const nextMonth = () => setCurrentMonth((m) => addMonths(m, 1))

  /* ---------------- helpers ---------------- */
  const isPast = (date) =>
    isBefore(date, new Date(new Date().setHours(0, 0, 0, 0)))

  const isSelected = (date) =>
    range?.startDate &&
    (isSameDay(date, range.startDate) || isSameDay(date, range.endDate))

  const isInRange = (date) =>
    range?.startDate &&
    range?.endDate &&
    date > range.startDate &&
    date < range.endDate

  const selectDate = (date) => {
    if (!range?.startDate || range?.endDate) {
      setRange({ startDate: date, endDate: null })
    } else if (date < range.startDate) {
      setRange({ startDate: date, endDate: range.startDate })
    } else {
      setRange({ ...range, endDate: date })
    }
    if (onClose) onClose()
  }
  const getMonthDates = (offset) => {
    const month = addMonths(currentMonth, offset)
    const start = startOfWeek(startOfMonth(month))
    const end = endOfWeek(endOfMonth(month))

    const days = []
    let day = start

    while (day <= end) {
      days.push(new Date(day)) // ✅ FIX
      day = addDays(day, 1)
    }

    return days
  }

  /* ---------------- UI ---------------- */
  return (
    <div className='bg-white rounded-xl shadow-xl p-4 w-full'>
      {/* HEADER */}
      <div className='flex items-center justify-between mb-4'>
        <button onClick={prevMonth}>
          {' '}
          <BsChevronLeft />
        </button>

        <div className='flex items-center gap-6 font-semibold'>
          <span>{format(currentMonth, 'MMMM yyyy')}</span>
          <span>–</span>
          <span>{format(addMonths(currentMonth, 1), 'MMMM yyyy')}</span>
        </div>

        <button onClick={nextMonth}>
          {' '}
          <BsChevronRight />
        </button>
      </div>

      {/* CALENDARS */}
      <div className='grid grid-cols-1 gap-6 lg:grid-cols-2'>
        {[0, 1].map((offset) => (
          <div key={offset} className={offset === 1 ? 'hidden lg:block' : ''}>
            {/* MONTH LABEL (only lg) */}
            <h4 className='hidden lg:block text-center font-semibold mb-2'>
              {format(addMonths(currentMonth, offset), 'MMMM yyyy')}
            </h4>

            {/* WEEK DAYS */}
            <div className='grid grid-cols-7 text-center text-sm font-semibold mb-2'>
              {WEEK_DAYS.map((d) => (
                <div key={d}>{d}</div>
              ))}
            </div>

            {/* DATES */}
            <div className='grid grid-cols-7 gap-1'>
              {getMonthDates(offset).map((date, i) => {
                const disabled = isPast(date)
                const selected = isSelected(date)
                const inRange = isInRange(date)

                return (
                  <button
                    key={i}
                    onClick={() => !disabled && selectDate(date)}
                    disabled={disabled}
                    className={`
        h-10 w-10 rounded-full text-sm transition
        ${disabled ? 'blur:[1px] cursor-not-allowed' : ''}
        ${selected ? 'bg-blue-600 text-white' : ''}
        ${inRange ? 'bg-blue-100' : ''}
      `}
                  >
                    {date.getDate()}
                  </button>
                )
              })}
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

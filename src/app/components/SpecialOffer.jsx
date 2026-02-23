import Image from 'next/image'
import Link from 'next/link'

const SpecialOffer = () => {
  return (
    // Special Offer Section
    <section className='w-full pt-20 md:pt-30 px-4 md:px-8 lg:px-15'>
      <>
        <div className='text-center mb-10'>
          <h1 className='font-semibold text-[30px]'>Special Offers</h1>
          <p className='text-[16px] text-[#697488] mt-2'>
            These popular destinations have a lot to offer
          </p>
        </div>
        {/* Offers Grid */}
        <div className='max-w-[1330px] mx-auto  grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 '>
          {/* Card 1 */}
          <div className='relative w-full aspect-[41/35]  overflow-hidden rounded-sm '>
            <Image src='/tripp.png' fill className='object-cover' alt='trip' />

            {/* Overlay */}
            <div className='absolute inset-0 flex h-full flex-col p-8 sm:p-12 lg:p-8 xl:p-12'>
              <h1 className='text-2xl font-semibold mb-3 text-white'>
                Things To Do On <br /> Your Trip
              </h1>
              <Link href='#' className='mt-9 inline-block min-w-[180px]'>
                <button className=' px-12 py-4 bg-white text-center text-[15px] font-medium hover:bg-blue-700 hover:text-white transition rounded-sm cursor-pointer '>
                  Experiences
                </button>
              </Link>
            </div>
          </div>

          {/* Card 2 */}
          <div className='relative w-full aspect-[41/35]  overflow-hidden rounded-sm group'>
            <Image src='/deals.jpg' fill className='object-cover' alt='trip' />

            {/* Overlay */}
            <div className='absolute inset-0 flex h-full flex-col p-8 sm:p-12 lg:p-8 xl:p-12'>
              <p className='text-15 mb-2.5 font-medium text-white'>
                Enjoy Summer Deals
              </p>
              <h1 className='text-2xl font-bold text-white sm:text-3xl lg:text-2xl xl:text-3xl'>
                Up To 70% Discount!
              </h1>
              <Link href='#' className='mt-9 inline-block min-w-[180px]'>
                <button className=' px-12 py-4 bg-white text-center text-[15px] font-medium hover:bg-blue-700 hover:text-white transition rounded-sm cursor-pointer'>
                  Learn More
                </button>
              </Link>
            </div>
          </div>

          {/* Card 3 */}
          <div className='relative w-full aspect-[41/35]  overflow-hidden rounded-sm group'>
            <Image
              src='/airplane.png'
              fill
              className='object-cover'
              alt='trip'
            />

            {/* Overlay */}
            <div className='absolute inset-0 flex h-full flex-col p-8 sm:p-12 lg:p-8 xl:p-12'>
              <h1 className='text-2xl font-bold text-white sm:text-3xl lg:text-2xl xl:text-3xl'>
                Let Your Curiosity Do The Booking
              </h1>
              <Link href='#' className='mt-9 inline-block min-w-[180px]'>
                <button className=' px-12 py-4 bg-white text-center text-[15px] font-medium hover:bg-blue-700 hover:text-white transition rounded-sm cursor-pointer'>
                  Experiences
                </button>
              </Link>
            </div>
          </div>
        </div>
      </>
    </section>
  )
}

export default SpecialOffer

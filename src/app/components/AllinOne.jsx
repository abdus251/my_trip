import Image from 'next/image'
import { FaApple, FaGooglePlay } from 'react-icons/fa'

const AllinOne = () => {
  return (
    <>
      <div className='w-full px-4 md:px-10 lg:px-15'>
        <div className='flex flex-col lg:flex-row-reverse gap-10 py-20 md:py-30 items-start md:-ml-2 md:mr-5'>
          {/* IMAGE */}
          <div className='w-full'>
            <Image
              src='/Frame.png'
              alt='allinone'
              width={600}
              height={600}
              className='w-full h-auto'
            />
          </div>

          {/* TEXT */}
          <div className='flex-1 text-left'>
            <h1 className='sm:text-[40px] text-3xl leading-tight font-semibold mb-5'>
              Your <span className='text-[#3554d1]'>all-in-one</span> travel
              app.
            </h1>

            <p className='text-[15px] text-[#697488] leading-6.5 tracking-[0.02em]'>
              Book in advance or last-minute with GoTrip. Receive instant
              confirmation. Access your booking info offline.
            </p>

            <div className='flex flex-col sm:flex-row gap-5 mt-10'>
              <button className='flex items-center gap-4 w-[210px] h-[60px] rounded-md bg-[#051036] text-white px-4'>
                <FaApple size={25} />
                <div className='flex flex-col leading-tight text-left'>
                  <span className='text-sm'>Download on the</span>
                  <span className='text-[15px] font-semibold'>App Store</span>
                </div>
              </button>

              <button className='flex items-center gap-4 w-[210px] h-[60px] rounded-md bg-[#051036] text-white px-4'>
                <FaGooglePlay size={25} />
                <div className='flex flex-col leading-tight text-left'>
                  <span className='text-sm'>Get it on</span>
                  <span className='text-[15px] font-semibold'>Google Play</span>
                </div>
              </button>
            </div>
          </div>
        </div>
      </div>
    </>
  )
}

export default AllinOne

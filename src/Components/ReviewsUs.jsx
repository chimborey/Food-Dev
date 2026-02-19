import React from 'react'
import R1 from '../assets/r1.jpeg'
import R2 from '../assets/r2.jpg'
import R3 from '../assets/r3.webp'
const ReviewsUs = () => {
  return (
    <section className='w-full py-14 overflow-hidden bg-blue-900'>
      <main className='mt-12 container'>
        {/* Reviews-center */}
        <h3 className='font-group mx-auto text-center' data-aos='zoom-in' data-aos-delay='300'>customer's reviews</h3>
        {/* Reviews-grid */}
        <div className='grid grid-cols-1 md:grid-cols-3 gap-6 mt-7'>
          {/* grid01 */}
          <div className='w-full overflow-hidden -rotate-3 hover:rotate-0 bg-white shadow rounded-lg cursor-not-allowed border-blue-200 hover:scale-95 transition-all duration-300'>
            <p className='font-desc px-3'>Lorem ipsum, dolor sit amet consectetur adipisicing elit. Fugit accusamus quibusdam, necessitatibus animi dolorum quisquam placeat sint, aperiam nihil non ex tenetur voluptate quia ducimus, illo nobis nemo fugiat praesentium hic totam. Soluta eum laudantium ex debitis officiis, similique corrupti veniam iusto facilis asperiores, rerum beatae nihil nisi maiores, atque quo delectus inventore reiciendis rem quibusdam odit repudiandae iure! Porro beatae quibusdam, rerum totam iusto consectetur harum reprehenderit recusandae quos laudantium eaque quis. Quia ratione voluptatibus ipsa!</p>

            <div className='flex items-center justify-center mb-12 mt-4 gap-2'>
              <img src={R1} alt="" className='w-12 h-12 rounded-full'/>
              <h3  className='span-group'>sophia azura</h3>
            </div>
          </div>
          {/* grid02 */}
          <div className='w-full overflow-hidden -rotate-3 hover:rotate-0 bg-white shadow rounded-lg cursor-not-allowed border-blue-200 hover:scale-95 transition-all duration-300'>
            <p className='font-desc px-3'>Lorem ipsum, dolor sit amet consectetur adipisicing elit. Fugit accusamus quibusdam, necessitatibus animi dolorum quisquam placeat sint, aperiam nihil non ex tenetur voluptate quia ducimus, illo nobis nemo fugiat praesentium hic totam. Soluta eum laudantium ex debitis officiis, similique corrupti veniam iusto facilis asperiores, rerum beatae nihil nisi maiores, atque quo delectus inventore reiciendis rem quibusdam odit repudiandae iure! Porro beatae quibusdam, rerum totam iusto consectetur harum reprehenderit recusandae quos laudantium eaque quis. Quia ratione voluptatibus ipsa!</p>

            <div className='flex items-center justify-center mb-12 mt-4 gap-2'>
              <img src={R2} alt="" className='w-12 h-12 rounded-full'/>
              <h3  className='span-group'>john deo</h3>
            </div>
          </div>{/* grid03 */}
          <div className='w-full overflow-hidden -rotate-3 hover:rotate-0 bg-white shadow rounded-lg cursor-not-allowed border-blue-200 hover:scale-95 transition-all duration-300'>
            <p className='font-desc px-3'>Lorem ipsum, dolor sit amet consectetur adipisicing elit. Fugit accusamus quibusdam, necessitatibus animi dolorum quisquam placeat sint, aperiam nihil non ex tenetur voluptate quia ducimus, illo nobis nemo fugiat praesentium hic totam. Soluta eum laudantium ex debitis officiis, similique corrupti veniam iusto facilis asperiores, rerum beatae nihil nisi maiores, atque quo delectus inventore reiciendis rem quibusdam odit repudiandae iure! Porro beatae quibusdam, rerum totam iusto consectetur harum reprehenderit recusandae quos laudantium eaque quis. Quia ratione voluptatibus ipsa!</p>

            <div className='flex items-center justify-center mb-12 mt-4 gap-2'>
              <img src={R3} alt="" className='w-12 h-12 rounded-full'/>
              <h3  className='span-group'>victoria zee</h3>
            </div>
          </div>
        </div>
      </main>
    </section>
  )
}

export default ReviewsUs
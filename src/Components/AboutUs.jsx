import React from 'react'
import { Link } from 'react-router-dom'
import A1 from '../assets/a1.png'
const AboutUs = () => {
  return (
    <section className='w-full py-14 bg-white'>
      <main className='mt-12 container'>
        {/* about */}
        <div className='grid grid-cols-1 md:grid-cols-2 gap-6'>
          {/* about-left-img */}
          <div className='overflow-hidden' data-aos-delay='450' data-aos='fade-up'>
            <img src={A1} alt="" className='sm:w-full -rotate-12 sm:h-44 md:w-[370px] md:h-[370px] rounded-lg hover:scale-95 transition-all duration-300 cursor-not-allowed hover:rotate-0'/>
          </div>
          {/* about-right-text*/}
          <div className='flex flex-col items-start space-y-4 justify-center'>
              <h3 className='font-group' data-aos='fade-up' data-aos-delay='300'>why chodde us?</h3>
              <p className='font-desc' data-aos='fade-up' data-aos-delay='600'>Lorem ipsum, dolor sit amet consectetur adipisicing elit. Quidem, voluptas cum! Nemo labore quasi consequatur soluta id ab libero, aliquid eum, nobis, voluptatum maiores unde esse officia? Corrupti, earum odit recusandae ad quibusdam labore sapiente.</p>
              <p className='font-desc' data-aos='fade-up' data-aos-delay='900'>Lorem ipsum, dolor sit amet consectetur adipisicing elit. Quidem, voluptas cum! Nemo labore quasi consequatur soluta id ab libero, aliquid eum, nobis, voluptatum maiores unde esse officia? Corrupti, earum odit recusandae ad quibusdam labore sapiente.</p>
              <div data-aos='fade-up' data-aos-delay='1200' >
                <Link to={'/menu'} className='btn text-center'>order now</Link>
              </div>
          </div>
        </div>
      </main>
    </section>
  )
}

export default AboutUs
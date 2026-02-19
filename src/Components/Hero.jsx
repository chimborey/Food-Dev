import React from 'react'
import H1 from '../assets/h1.avif'
import { Link } from 'react-router-dom'
const Hero = () => {
  return (
    <section className='w-full h-screen py-14 mt-12' style={{backgroundImage:`url(${H1})`, backgroundPosition:'center', backgroundRepeat: 'no-repeat', backgroundSize: 'cover'}}>
      <main className='container grid grid-cols-1 md:grid-cols-2 gap-6'>
        {/* hero-left-text */}
        <div className='flex justify-center items-start flex-col'>
          <h3 className='font-hero' data-aos='fade-up' data-aos-delay='300'>elevate your innet <br /> food with every <br /> bite.</h3>
          <p className='font-desc' data-aos='fade-up' data-aos-delay='600'>Lorem ipsum dolor sit amet consectetur adipisicing elit. Laboriosam placeat fugiat aperiam expedita distinctio amet maxime ipsam reprehenderit natus voluptatem harum repudiandae eius perspiciatis eligendi qui ea obcaecati enim, quod veniam aspernatur quibusdam vel recusandae optio? Quasi!</p>
          <div data-aos='fade-up' data-aos-delay='900' className='items-center flex justify-center mx-auto'>
            <Link to={'/menu'} className='btn text-center'>order now</Link>
          </div>
        </div>
      </main>
    </section>
  )
}

export default Hero
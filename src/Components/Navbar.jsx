import React from 'react'
import {Link} from 'react-router-dom'
import { GiForkKnifeSpoon } from "react-icons/gi";
import { MdCloseFullscreen } from "react-icons/md";
import { RiMenu5Line } from "react-icons/ri";
const Navbar = () => {
  // scrolled section
  const [isscrolled,setIsscrolled] = React.useState(false)
  React.useEffect(()=>{
    const handleScroll = ()=>{
      setIsscrolled(window.screenY > 50)
    }
    window.addEventListener ('scroll', handleScroll)
    return ()=>{
      window.removeEventListener('scroll', handleScroll)
    }
  }, [])
  // click menu
  const [isOpenNav, setisOpenNav] = React.useState(false)
  return (
    <section className={` w-full top-0 left-0 z-50 fixed shadow-md backdrop-blur-3xl shadow-gray-500 ${isscrolled ? '':'bg-transparent'}`}>
      <nav className='h-14 flex justify-between items-center container' data-aos='zoom-in' data-aos-delay='600'>
        {/* logo */}
        <div className='flex gap-2 items-center'>
          <GiForkKnifeSpoon size={25} className='text-black'/>
          <Link to='/' className='font-title'>food dev</Link>
        </div>
        {/* menu */}
        <div className='py-14 hidden md:block'>
          <div className='flex items-center justify-between gap-9'>
          <Link to='/' className='font-title  font-text'> <hr /> home</Link>
          <Link to='/about' className='font-title font-text'> <hr /> about</Link>
          <Link to='/menu' className='font-title font-text'> <hr /> menu</Link>
          <Link to='/reviews' className='font-title font-text'> <hr /> reviews</Link>
          </div>
        </div>
        {/* click menu */}
        <div className='flex gap-2 items-center'>
          {/* login */}
          <button className='login'>login</button>

          {/* click menu */}
          <button className='md:hidden sm:block'>
            {
              isOpenNav ?
              <MdCloseFullscreen className='text-black' size={25} onClick={()=> setisOpenNav(!isOpenNav)}/>
              :
              <RiMenu5Line className='text-black' size={25} onClick={()=> setisOpenNav(!isOpenNav)}/>
            }
          </button>
        </div>
      </nav>
      {/* menu mobile */}
      <div className={` w-full md:hidden absolute top-14 bg-blue-400 transition-all duration-300 py-14 ${isOpenNav ? 'left-0' : '-left-[590px]'}`}>
          <div className='flex flex-col items-center justify-between space-y-4'>
          <Link to='/' className='font-title  font-text'> <hr /> home</Link>
          <Link to='/about' className='font-title font-text'> <hr /> about</Link>
          <Link to='/menu' className='font-title font-text'> <hr /> menu</Link>
          <Link to='/reviews' className='font-title font-text'> <hr /> reviews</Link>
          </div>
        </div>
    </section>
  )
}

export default Navbar
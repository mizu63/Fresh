import React, { useState } from 'react'
import Container from '../Components/Container'
import Image from '../Components/Image'
import Logo from "../assets/Logo.png"
import Listitem from '../Components/Listitem'
import Flex from '../Components/Flex'
import { Link } from 'react-router-dom';
import { HashLink } from 'react-router-hash-link';
import Login from "../Mizu/Login"
import { FaBarsStaggered } from "react-icons/fa6";
import { FaTimes } from "react-icons/fa";

function Navber() {
    let [manushow,setmanushow]=useState(false)
    let handelclick =()=>{
         setmanushow(!manushow)
    }
    return (
        <nav className='bg-[#FAE3B6] py-0.5 fixed w-full top-0 z-50 '>
            <Container>
                <Flex className="justify-between items-center mt-0.5 md:mt-3">
                    <div>
                        <HashLink smooth to="/#mizu">
                            <Image className="h-7 md:h-auto" src={Logo} alt="Logo" />
                        </HashLink>

                    </div>
                    <div>
                        <ul className={` ${manushow ?"block w-full absolute top-[65px] left-0 px-2.5 py-1 bg-[#FAE3B6] rounded-bl-2xl": "hidden"} md:flex gap-[59px]`}>
                            {/* <Listitem text="Men" to="/" /> */}
                            <Listitem text="Woman" to="/" />
                            <Listitem text="Kids" to="/Fashion" />
                            <Listitem text="Collection" to="/Hero" />
                            <Listitem text="Trends" to="/Footer" />
                        </ul>
                    </div>
                   <div className='flex items-center gap-3'>
                     <div >
                        <Link to="/Login">
                            <button className='bg-[#FAE3B6] py-0.5 md:py-2.5 px-3 md:px-7 text-2xl text-white font-semibold font-pop border border-[#FFD687] rounded-[10px] hover:bg-amber-400'>
                                Login
                            </button>
                        </Link>
                        {/* <button className='bg-[#FAE3B6] py-2.5 px-7 text-2xl text-white font-semibold font-pop border border-[#FFD687] rounded-[10px] hover:bg-amber-400 text-white'>Login</button> */}
                        <button className='hidden md:inline-block  bg-[#FDBB57] py-2.5 px-7 text-2xl font-semibold font-pop ml-2.5 rounded-[10px]'>Sign up</button>
                    </div>
                    {/* <FaBarsStaggered onClick={handelclick} className=' text-xl md:hidden' /> */}
                    <div onClick={handelclick} className='text-xl md:hidden cursor-pointer'>
                            {manushow ? <FaTimes /> : <FaBarsStaggered />}
                        </div>
                   </div>
                </Flex>
            </Container>
        </nav>
    )
}

export default Navber

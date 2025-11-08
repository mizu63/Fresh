import React from 'react'
import Container from '../Components/Container'
import Image from '../Components/Image'
import Logo from "../assets/Logo.png"
import Listitem from '../Components/Listitem'
import Flex from '../Components/Flex'

function Navber() {
    return (
        <nav className='bg-[#FAE3B6] py-0.5'>
            <Container>
               <Flex className="justify-between items-center mt-3">
                 <div>
                    <Image src={Logo} />
                </div>
                <div>
                    <ul className='flex gap-[59px]'>
                        <Listitem text="Men" />
                        <Listitem text="Woman" />
                        <Listitem text="Kids" />
                        <Listitem text="Collection" />
                        <Listitem text="Trends" />
                    </ul>
                </div>
                <div>
                    <button className='bg-[#FAE3B6] py-2.5 px-7 text-2xl font-semibold font-pop border border-[#FFD687] rounded-[10px]'>Login</button>
                     <button className='bg-[#FDBB57] py-2.5 px-7 text-2xl font-semibold font-pop ml-2.5 rounded-[10px]'>Sign up</button>
                </div>
               </Flex>
            </Container>
        </nav>
    )
}

export default Navber

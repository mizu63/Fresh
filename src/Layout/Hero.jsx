import React from 'react'
import Container from '../Components/Container'
import Flex from '../Components/Flex'
import Image from '../Components/Image'
import image1 from '../assets/image1.png'
import image2 from '../assets/image2.png'
import image3 from "../assets/image3.png"
function Hero() {
    return (
        <section className='bg-white '>
            <Container>
               <div className='pt-[147px] pb-30'>
                 <h1 className='text-[64px] font-fuk text-center font-bold w-full'>
                    New Collection
                </h1>
                <Flex className='gap-x-24 mt-26'>
                    <div
                        className="w-1/3 h-[402px] bg-cover bg-center rounded-[20px] relative flex items-end justify-center"
                        style={{ backgroundImage: `url(${image1})` }}
                    >
                        <h1 className="text-2xl text-black font-semibold mb-10 font-pop bg-white  text-center px-[108px] py-2.5 rounded-2xl">Sweater</h1>
                    </div>

                   <div
                        className="w-1/3 h-[402px] bg-cover bg-center rounded-[20px] relative flex items-end justify-center"
                        style={{ backgroundImage: `url(${image2})` }}
                    >
                        <h1 className="text-2xl text-black font-semibold mb-10 font-pop bg-white  text-center px-[108px] py-2.5 rounded-2xl">Jeans</h1>
                    </div>
                    <div
                        className="w-1/3 h-[402px] bg-cover bg-center rounded-[20px] relative flex items-end justify-center"
                        style={{ backgroundImage: `url(${image3})` }}
                    >
                        <h1 className="text-2xl text-black font-semibold mb-10 font-pop bg-white  text-center px-[108px] py-2.5 rounded-2xl">Baskets</h1>
                    </div>
                </Flex>
               </div>
            </Container>
        </section>
    )
}

export default Hero

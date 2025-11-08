import React from 'react'
import Container from '../Components/Container'
import Flex from '../Components/Flex'
import Image from '../Components/Image'
import Bannerimage from "../assets/banner.png"

function Banner() {
    return (
        <section className='bg-[#FAE3B6] '>
            <Container>
                <Flex className="pt-[134px] pb-[185px]">
                    <div className='w-1/2'>
                        <h1 className='text-[64px] mt-6 font-semibold text-black font-pop'>Find The Best Fashion Style
                            For You</h1>
                    <p className='text-[22px] font-normal text-black font-pop'>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Arcu, odio pellentesque mattis pulvinar felis. At arcu ornare rhoncus, elementum non viverra. </p>
                      <button className=' mt-15 bg-[#000000] py-6 px-23 text-2xl text-white font-semibold font-pop rounded-[10px]'>SHOP NOW</button>
                    </div>
                    <div className='w-1/2 pl-[114px] pb-[102px]'>
                    <Image src={Bannerimage}/>
                    </div>
                </Flex>
            </Container>
        </section>
    )
}

export default Banner

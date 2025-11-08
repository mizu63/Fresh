import React from 'react'
import Container from '../Components/Container'
import Flex from '../Components/Flex'
import image4 from "../assets/image4.png"
import Image from '../Components/Image'
function Fashion() {
    return (
        <section >
            <Container>
                <div className='pt-[200px]' >
                    <Flex>
                        <div className='w-1/2 '>
                            <Image src={image4} />
                        </div>
                        <div className='w-1/2  pl-[34px]'>

                            <h1 className='text-[64px] font-bold '>Best Fashion
                                Since 2010</h1>
                            <p className='text-2xl font-semibold font-pop mt-[63px]'>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Arcu, odio pellentesque mattis pulvinar felis. At arcu ornare rhoncus, elementum non viverra. </p>


                            <div className="mt-[130px] bg-[#FFF2D9] rounded-xl grid grid-cols-3 gap-4 text-center py-5 px-2 mb-[103px]">
                                <div className=''>
                                    <p className="text-[64px] font-bold text-gray-900">2010</p>
                                    <p className="text-gray-600 text-[28px] font-medium">Founded </p>
                                </div>
                                <div>
                                    <p className="text-[64px] font-bold text-gray-900">5000+</p>
                                    <p className="text-gray-600 text-[28px] font-medium">Product Sold </p>
                                </div>
                                <div>
                                    <p className="text-[64px] font-bold text-gray-900">4500+</p>
                                    <p className="text-gray-600 text-[28px] font-medium">Best Reviews</p>
                                </div>
                            </div>
                        </div>
                    </Flex>
                </div>
            </Container>
        </section>
    )
}

export default Fashion

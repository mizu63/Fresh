import React from 'react'
import Container from '../Components/Container'
import Flex from '../Components/Flex'
import image5 from "../assets/image5.png"
import image6 from "../assets/image6.png"
import Image from '../Components/Image'
function Footer() {
    return (
        <section className='bg-[#CFA485] text-white mb-6 '>
            <Container>
                <Flex className="pt-[175px] pb-[170px]">
                    <div className='w-[40%] pl-7'>
                     <h1  className='text-[64px] font-bold '>Best Seller Product</h1>
                    <p className='text-2xl font-bold mt-10'>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ac neque, velit tortor quam at donec etiam bibendum sagittis. Libero tempor, lacus amet, scelerisque neque mauris odio risus nec. Nisl, parturient at morbi morbi sit arcu. At integer maecenas tortor non lectus.</p>
                     <button className=' mt-15 bg-[#000000] py-6 px-23 text-2xl text-white font-semibold font-pop rounded-[10px]'>Learn MORE</button>
                    </div>
                    <div className='w-[30%]'>
                       <Image src={image5} />
                    </div>
                    <div className='w-[30%]'>
                          <Image src={image6} />

                    </div>
                </Flex>
            </Container>



        </section>
    )
}

export default Footer

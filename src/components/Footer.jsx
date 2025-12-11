import React from 'react'
import { assets } from '../assets/assets'

const Footer = () => {
    return (
        <div className='px-5 md:mx-10'>
            <div className='flex flex-col sm:grid sm:grid-cols-[3fr_1fr_1fr] gap-14 my-10 mt-40 text-sm'>

                {/*--------- Left Section */}
                <div>
                    <img className='mb-5 w-32 md:w-40' src={assets.logo} alt="Logo" />
                    <p className='text-gray-600 leading-6 max-w-md'>
                        Lorem ipsum dolor sit amet consectetur adipisicing elit. Nostrum animi quae modi hic. Saepe deleniti dolore debitis voluptatum magni minima incidunt molestias distinctio tempore, necessitatibus eveniet fugiat quaerat veniam architecto vero dolor accusantium quo id, reprehenderit mollitia hic ipsam blanditiis? Dicta, fuga suscipit.
                    </p>
                </div>

                {/*--------- Center Section */}
                <div>
                    <p className='text-lg md:text-xl font-medium mb-5'>COMPANY</p>
                    <ul className='flex flex-col gap-2 text-gray-600'>
                        <li>Home</li>
                        <li>About us</li>
                        <li>Contact us</li>
                        <li>Privacy policy</li>
                    </ul>
                </div>

                {/*--------- Right Section */}
                <div>
                    <p className='text-lg md:text-xl font-medium mb-5'>GET IN TOUCH</p>
                    <ul className='flex flex-col gap-2 text-gray-600'>
                        <li>+1-212-456-789</li>
                        <li>nihalsingh.net@gmail.com</li>
                    </ul>
                </div>
            </div>

            {/*------------ Copyright Text --------- */}
            <div>
                <hr />
                <p className='py-5 text-xs md:text-sm text-center text-gray-500'>
                    Copyright 2025 © Prescripto - All Rights Reserved.
                </p>
            </div>
        </div>
    )
}

export default Footer

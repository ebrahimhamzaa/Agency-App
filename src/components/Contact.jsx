import React, { useState } from 'react'
import Title from './Title'
import assets from '../assets/assets'
import toast from 'react-hot-toast';

export default function Contact() {
    const [result, setResult] = useState("");

    const onSubmit = async (event) => {
        event.preventDefault();
        const formData = new FormData(event.target);
        formData.append("access_key", "91bce351-d0a9-4f39-a5fc-70cbef01fd52");

        try {
            const response = await fetch("https://api.web3forms.com/submit", {
                method: "POST",
                body: formData
            });

            const data = await response.json();
            if (data.success) {
                toast.success("Success!")
            } else {
                toast.error(data.message)

            }

        } catch (error) {
            toast.error(error.message)

        }
        // setResult(data.success ? "Success!" : "Error");
    };




    return (
        <div id='contact' className='container-app pt-20 '>
            <Title title="Reach out to us" text="from strtegy to execution, we craft didigtal solutions that your  business forwards" />
            <form onSubmit={onSubmit} className='mt-8  grid sm:grid-cols-2 gap-5'>
                <div>
                    <p className='mb-2 text-sm font-medium text-p-text'>Your name</p>
                    <div className='flex items-center border border-gray-300 pl-3 rounded-lg'>
                        <img src={assets.person_icon} alt="person-icon" />
                        <input name='name' type="text" className='text-sm outline-none p-3 w-full ' placeholder='Enter your name' />
                    </div>

                </div>
                <div>
                    <p className='mb-2 text-sm font-medium text-p-text'>Your Email</p>
                    <div className='flex items-center border border-gray-300 pl-3 rounded-lg'>
                        <img src={assets.email_icon} alt="person-icon" />
                        <input name='email' type="email" className='text-sm outline-none p-3 w-full ' placeholder='Enter your name' />
                    </div>

                </div>
                <div className='sm:col-span-2'>
                    <p className='mb-2 text-sm font-medium text-p-text'>Message</p>
                    <textarea name='message' rows={8} className=' p-3 border border-gray-300 w-full rounded-lg  ' placeholder='Enter your message' />
                </div>
                <button className='text-white tex-sm cursor-pointer flex gap-2  bg-primary w-max px-10 py-3 rounded-full ' type='submit'>submit
                    <img src={assets.arrow_icon} className='w-5' alt="arrow" />
                </button>



            </form>

        </div>
    )
}

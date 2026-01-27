import React from 'react'

const contact = () => {
  return (
    <div>
     <div class="absolute inset-0 -z-10 h-full w-full bg-white bg-[linear-gradient(to_right,#f0f0f0_1px,transparent_1px),linear-gradient(to_bottom,#f0f0f0_1px,transparent_1px)] bg-[size:6rem_4rem]"></div>
        <div className='flex justify-center items-center flex-col p-10 font-bold'>
      <h1 className='text-4xl text-purple-600'>Having some trouble while generating your urls? </h1>
      <div className='flex justify-center items-center flex-col  font-bold'>
      <h1 className='text-4xl text-purple-600'> You can contact us on our official helpline and numbers for Help!</h1>
      </div>

      
      </div>
      <div>
        <h2 className='flex justify-center font-extrabold text-4xl text-cyan-900'>Our Helpline Number:</h2>
        
      </div>
      <div className='flex justify-center items-center pt-6 gap-3 '>
        <span className='text-3xl font-bold  text-black '>7474</span>
        <img className='w-7' src="/phone.png" alt="" />
      </div>
      <div>
        <h2 className='flex justify-center font-extrabold text-4xl text-cyan-900 pt-22'>Our WhatsApp Number:</h2>
        
      </div>
      <div className='flex justify-center items-center pt-6 gap-3  '>
        <span className='text-3xl font-bold  text-black '>+92 3170143593</span>
        <img className='w-7' src="/whatsapp.png" alt="" />
      </div>
      
    </div>
  )
}

export default contact

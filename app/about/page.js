import React from 'react'

const about = () => {
  return (
    <div>
        <div class="absolute top-0 z-[-2] h-screen w-screen bg-white bg-[radial-gradient(ellipse_80%_80%_at_50%_-20%,rgba(120,119,198,0.3),rgba(255,255,255,0))]"></div>
      <section>

        <div className='flex justify-center items-center '>
            <img className='w-96 ' src="/about.png" alt="" />
        </div>

        <div className='pt-3'>
            <h1 className='text-4xl font-bold text-[#27A9F5]'>Who are we?</h1>
        </div>
        
           
        <div className='flex gap-2  '>
             <img className='w-5 h-7 relative top-1.5' src="/info.png" alt="" />
             <div className='flex '>
             <div className=' font-bold text-2xl text-[#BB27F5]'>  We are a passionate team focused on building clean, modern, and reliable digital experiences. Our goal is to create applications that are easy to use, secure, and designed with real users in mind. We believe good software should solve real problems without unnecessary complexity.</div>
             </div>
        </div>

         <div className='pt-10'>
            <h1 className='text-4xl font-bold text-[#27A9F5]'>Why we care?</h1>
        </div>

        <div className='flex gap-2  '>
            <img className='w-5 h-7 relative top-1.5' src="/care.png" alt="" />
             <div className='flex '>
             <div className=' font-bold text-2xl text-[#BB27F5]'>  We care because technology should make life easier, not harder. Every product we build is designed with real people in mind, focusing on clarity, usability, and reliability. Our goal is to create solutions that genuinely help users and solve meaningful problems.</div>
             </div>
        </div>
      </section>
    </div>
  )
}

export default about

import Image from "next/image";
import Link from "next/link";

export default function Home() {
  return (
   <main className="bg-purple-100">
    <section className="grid grid-cols-2 h-[50vh]">
      <div className=" flex flex-col gap-4 justify-center items-center">
        <p className="font-bold text-3xl">The best URL shortener in the Market</p>
        <p className="px-20 text-center">We are the most straightforward URL shortener in the wrold.Most url shorteners will track you or ask you to give details for Login.We understand your needs and hence we have created this URL shortener</p>
        <div className='flex gap-4 text-white'>
            <Link href="/generate"><button className='bg-purple-500 shadow rounded-lg p-3 py-1.5 font-bold cursor-pointer'>Try Now</button></Link>
            <Link href="/github"><button className='bg-purple-500 shadow rounded-lg p-3 py-1.5 font-bold cursor-pointer'>Github</button></Link>
           </div>
      </div>


      <div className=" relative">
<Image className="mix-blend-darken" alt="an image of vector" fill={true} src={"/vector.jpg"}/>
      </div>
    </section>
   </main>
  );
}

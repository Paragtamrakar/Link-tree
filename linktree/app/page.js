"use client"
import { useState } from "react";
import { useRouter } from "next/navigation";

export default function Home() {
  const [text, settext] = useState("")
  const router = useRouter()
  const create = () => {
    router.push(`/login?handle=${text}`)
  }

  return (
    <>
      <main >
        <section className=" grid grid-cols-2 min-h-screen bg-[#d2e824]">
          <div className="p ml-[15vw] flex flex-col justify-center   gap-4 ">
            <p className=" font-extrabold text-8xl text-[#254f1a]">A link in bio <br />
              built for you. </p>
            <p className="text-[#254f1a]">
              Join 70M+ people using Linktree for their link in bio. One link to help you <br />
              share everything you create, curate and sell from your Instagram, TikTok, <br />
              Twitter, YouTube and other social media profiles.
            </p>
            <div className=" my-4 flex gap-5">
              <input value={text} onChange={(e) => settext(e.target.value)} className="p-4 bg-white rounded-md focus:outline-green-700" type="text" placeholder="linktr.ee/" />
              <button onClick={() => create()} className=" py-4 px-8 text-white font-semibold rounded-full bg-[#254f1a]">Get started for Free</button>
            </div>
          </div>
          <div className="img mr-[15vw] flex flex-col justify-center items-center">
            <video
              src="/video.webm"
              width="600"
              height="600"
              autoPlay
              loop
              muted
              playsInline

            >
              Your browser does not support the video tag.
            </video>
          </div>
        </section>
      </main>
    </>
  );
}

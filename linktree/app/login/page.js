"use client"
import React, { useState } from 'react'
import { ToastContainer, toast } from 'react-toastify';
import { useSearchParams } from 'next/navigation';

const Login = () => {
    const searchParams = useSearchParams()
    const [handle, sethandle] = useState(searchParams.get('handle'))
    const [links, setlinks] = useState([{ link: "", linktext: "" }])
    const [pic, setpic] = useState("")



    const handleChange = (index, link, linktext) => {
        setlinks((initialLinks) => {
            return initialLinks.map((item, i) => {
                if (i == index) {
                    return { link, linktext }
                }
                else {
                    return item
                }
            })
        })
    }

    // Sumbit all links function
    const submit = async (handle, links, pic) => {
        const myHeaders = new Headers()
        myHeaders.append("Content-type", "application/json")

        const raw = JSON.stringify({
            "links": links,
            "handle": handle,
            "pic": pic,
        })
        const requestOptions = {
            method: "POST",
            headers: myHeaders,
            body: raw,
            redirect: "follow"
        }

        const r = await fetch("http://localhost:3000/api/generate", requestOptions)
        const result = await r.json()
        if (result.success) {
            toast.success(result.message)
        }
        else {
            toast.error(result.message)
        }

        sethandle("")
        setlinks("")
        setpic("")
    }
    // links addition function.
    const addlink = () => {
        setlinks(links.concat([{ link: "", linktext: "" }]))
    }



    return (
        <main className=' bg-gray-300 '>
            <section className=" grid grid-cols-2 h-[100vh] ">

                <div className=" ml-[15vw] flex flex-col justify-center">
                    <h1 className=' mb-5 font-bold text-4xl'>Create your Linktree</h1>
                    <span className=' my-3'>
                        <h3 className=' text-lg font-semibold '>Step 1: Claim your handle</h3>
                        <input value={handle || ""} onChange={e => { sethandle(e.target.value) }} className=' p-3 bg-white  rounded-lg focus:outline-1 outline-blue-400' type="text" placeholder='Choose your handle' />
                    </span>
                    <h3 className=' text-lg font-semibold '>Step 2: Add your links</h3>
                    {links && links.map((item, index) => {
                        return <span key={index} className=' my-3 '>

                            <input value={item.linktext || ""} onChange={e => { handleChange(index, item.link, e.target.value) }} className=' p-3 bg-white  rounded-lg focus:outline-1 outline-blue-400' type="text" placeholder='Enter link text' />
                            <input value={item.link || ""} onChange={e => { handleChange(index, e.target.value, item.linktext,) }} className=' mx-4 p-3 bg-white  rounded-lg focus:outline-1 outline-blue-400' type="text" placeholder='Enter link' />
                        </span>
                    })}

                    <button onClick={() => addlink()} className=' w-fit font-semibold bg-black text-white px-3 py-2 text-shadow-white rounded-full hover:cursor-pointer hover:drop-shadow-2xl '>+ Add links</button>
                    <span className=' my-3'>
                        <h3 className=' text-lg font-semibold '>Step 3: Add Picture and Finalize</h3>
                        <input value={pic || ""} onChange={e => { setpic(e.target.value) }} className=' w-sm p-3 bg-white  rounded-lg focus:outline-1 outline-blue-400' type="text" placeholder='Enter link to your Picture' />
                    </span>
                    <button disabled={pic == "" || handle == "" || links[0].linktext == ""} onClick={() => { submit(handle, links, pic) }} className=' disabled:bg-gray-400 w-fit font-semibold bg-black text-white px-3 py-2 text-shadow-white rounded-full hover:cursor-pointer hover:drop-shadow-2xl '>Create your Linktree</button>
                </div>

                <div className=" overflow-hidden">
                    <img className='h-full w-full object-cover ' src="/login.webp" alt="login picture" />
                </div>

                <ToastContainer />
            </section>
        </main>
    )
}

export default Login

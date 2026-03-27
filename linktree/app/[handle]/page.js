import Link from "next/link"
import clientPromise from "@/lib/mongodb"
import { notFound } from "next/navigation";

export default async function Page({ params }) {
  const { handle } = await params
  const client = await clientPromise;
  const db = client.db("linktree")
  const collection = db.collection("links")
  // check handle name already  exists
  const item = await collection.findOne({ handle: handle })
  if (!item) {
    return notFound() ;
  }
  const item2 = {
    "_id": {
      "$oid": "68db992f0d47492cf565b626"
    },
    "links": [
      {
        "link": "https://www.facebook.com/parag",
        "linktext": "Facebook"
      },
      {
        "link": "https://www.instagram.com/ogm_officials/",
        "linktext": "Instagram"
      },
      {
        "link": "https://x.com/PIYUSHT44599077",
        "linktext": "twitter"
      }
    ],
    "handle": " parag3",
    "pic": "https://images.unsplash.com/photo-1614027164847-1b28cfe1df60?fm=jpg&q=60&w=3000&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8bGlvbnxlbnwwfHwwfHx8MA%3D%3D"
  }
  return <div className=" min-h-screen flex flex-col  py-20 items-center bg-purple-400">
<img className=" rounded-full object-cover" src={item.pic} alt=" Profile pic" height={120} width={120} />
    <p className=" font-bold">@{item.handle} </p>

    <div className="links">
      {item.links.map((item, index) => {
        return <div key={index} className=" bg-white px-30 py-2  my-3 rounded-lg text-center font-bold ">
          <Link target="_blank" href={item.link}>{item.linktext}</Link>
        </div>
      })}
    </div>
  </div>
}
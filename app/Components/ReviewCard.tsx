import Image from "next/image"


const ReviewCard = () => {

  const content = [{
    title: "“I finally feel calm again”",
    desc: "For months my mind felt constantly busy, and even small things felt overwhelming. Through therapy, I learned simple ways to slow my thoughts and feel more grounded. I feel calmer now and better able to handle daily stress.",
    imgSrc: '/1.png',
    name: 'Sarah M.'
  },
  {
    title: "“It took a few sessions, but…”",
    desc: "I was nervous about opening up, but I felt comfortable right away. Having a safe space to talk helped me understand what I was going through and begin healing at my own pace.",
    imgSrc: '/2.png',
    name: 'David L.'
  },

  {
    title: "“Over time I noticed…”",
    desc: "I felt stuck and unsure of what to do next in my life. Therapy gave me clarity and practical tools that I use every day. I feel more confident and hopeful about the future.",
    imgSrc: '/3.png',
    name: 'Priya K.'
  },
]

  return (
      <>
        {content?.map((item,index)=>(
          <div key={item.name} className="bg-card min-w-100% lg:w-fit h-fit rounded-2xl p-4 lg:p-6 flex flex-col justify-between">
            <div className="flex flex-col gap-4">
              <h3 className=" text-2xl lg:text-3xl font-semibold">
                {item.title}
              </h3>
              <p className="text-md text-body">
                {item.desc}
              </p>
            </div>
            <div className="flex gap-4 items-end">
              <div
              className="relative w-12 h-12 mt-10 overflow-hidden rounded-full border-2 border-background"
            >
              <Image src={item.imgSrc} alt="review image" fill className="object-cover" />

            </div>
            <span className="text-muted">{item.name}</span>
            </div>
          </div>
        ))}
      </>


    
  )
}

export default ReviewCard



import React from 'react'

export default async function ServiceDetailPage({ params }) {



     const data = [
    {
      id: "1",
      service_name: "Web Design",
      service_img: "https://i.ibb.co.com/8LnwLxpk/image-box.png",
      description:
        "We create stunning and user-friendly website designs tailored to your brand and business goals.",
    },
    {
      id: "2",
      service_name: "Web Development",
      service_img: "https://i.ibb.co.com/8LnwLxpk/image-box.png",
      description:
        "Custom and responsive websites built using modern technologies like React, Next.js, and Node.js.",
    },
    {
      id: "3",
      service_name: "UI/UX Design",
      service_img: "https://i.ibb.co.com/8LnwLxpk/image-box.png",
      description:
        "Designing clean, interactive, and user-centered interfaces for web and mobile applications.",
    },
    {
      id: "4",
      service_name: "SEO Optimization",
      service_img: "https://i.ibb.co.com/8LnwLxpk/image-box.png",
      description:
        "Improve your website’s ranking on Google and attract more organic traffic with our SEO strategies.",
    },
    {
      id: "5",
      service_name: "Digital Marketing",
      service_img: "https://i.ibb.co.com/8LnwLxpk/image-box.png",
      description:
        "Grow your business with data-driven marketing campaigns across social media and search engines.",
    },
    {
      id: "6",
      service_name: "App Development",
      service_img: "https://i.ibb.co.com/8LnwLxpk/image-box.png",
      description:
        "We build fast, secure, and feature-rich mobile applications for Android and iOS platforms.",
    },
    {
      id: "7",
      service_name: "Graphic Design",
      service_img: "https://i.ibb.co.com/8LnwLxpk/image-box.png",
      description:
        "Creative graphics, logos, and brand identity design to make your business stand out visually.",
    },
    {
      id: "8",
      service_name: "E-commerce Solutions",
      service_img: "https://i.ibb.co.com/8LnwLxpk/image-box.png",
      description:
        "Complete online store solutions with secure payment gateways and inventory management.",
    },
    {
      id: "9",
      service_name: "Content Writing",
      service_img: "https://i.ibb.co.com/8LnwLxpk/image-box.png",
      description:
        "Engaging and SEO-friendly content to help you communicate effectively with your audience.",
    },
    
  ];
  const { id } = await params;

  const singleData=data.find((d)=>d.id==id)
  if(singleData){
     return (
     <div className="flex flex-col md:flex-row items-center justify-center min-h-screen gap-10 p-10">
      <div className="max-w-lg">
        <h1 className="text-3xl font-bold text-blue-600 mb-3">
          {singleData.service_name}
        </h1>
        <p className="text-gray-700 mb-4">{singleData.description}</p>
        <p className="text-sm text-gray-500">Service ID: {id}</p>
      </div>

      <div>
        <img
          src={singleData.service_img}
          alt={singleData.service_name}
          className="w-80 h-80 object-contain rounded-lg shadow-lg"
        />
      </div>
    </div>
  )
}
  else{
return (
  <> <p>Not Found Service</p></>
  
)
  }
  

 
}

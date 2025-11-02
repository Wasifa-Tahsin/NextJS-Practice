import Link from "next/link";
import React from "react";

export default function ServicesPage() {
  const data = [
    {
      id: "1",
      service_name: "Web Design",
      service_img: "https://i.ibb.co/0VYw5YQ/web-design.jpg",
      description:
        "We create stunning and user-friendly website designs tailored to your brand and business goals.",
    },
    {
      id: "2",
      service_name: "Web Development",
      service_img: "https://i.ibb.co/3hykfQB/web-development.jpg",
      description:
        "Custom and responsive websites built using modern technologies like React, Next.js, and Node.js.",
    },
    {
      id: "3",
      service_name: "UI/UX Design",
      service_img: "https://i.ibb.co/Ky6sCZ7/ui-ux.jpg",
      description:
        "Designing clean, interactive, and user-centered interfaces for web and mobile applications.",
    },
    {
      id: "4",
      service_name: "SEO Optimization",
      service_img: "https://i.ibb.co/WpgGQhz/seo.jpg",
      description:
        "Improve your website’s ranking on Google and attract more organic traffic with our SEO strategies.",
    },
    {
      id: "5",
      service_name: "Digital Marketing",
      service_img: "https://i.ibb.co/Qff9ykD/digital-marketing.jpg",
      description:
        "Grow your business with data-driven marketing campaigns across social media and search engines.",
    },
    {
      id: "6",
      service_name: "App Development",
      service_img: "https://i.ibb.co/B6LJbR7/app-development.jpg",
      description:
        "We build fast, secure, and feature-rich mobile applications for Android and iOS platforms.",
    },
    {
      id: "7",
      service_name: "Graphic Design",
      service_img: "https://i.ibb.co/R2sKr0z/graphic-design.jpg",
      description:
        "Creative graphics, logos, and brand identity design to make your business stand out visually.",
    },
    {
      id: "8",
      service_name: "E-commerce Solutions",
      service_img: "https://i.ibb.co/PjXnYp2/ecommerce.jpg",
      description:
        "Complete online store solutions with secure payment gateways and inventory management.",
    },
    {
      id: "9",
      service_name: "Content Writing",
      service_img: "https://i.ibb.co/v1Y8Ffm/content-writing.jpg",
      description:
        "Engaging and SEO-friendly content to help you communicate effectively with your audience.",
    },
    {
      id: "10",
      service_name: "Cloud Hosting",
      service_img: "https://i.ibb.co/fqRHnYk/cloud-hosting.jpg",
      description:
        "Reliable and scalable cloud hosting services to keep your website online 24/7 with top performance.",
    },
  ];

  return (
    <div className="p-10">
      <h1 className="font-bold text-3xl mb-6 text-center">Our Services</h1>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {data.map((d) => (
          <div
            key={d.id}
            className="bg-white shadow-lg rounded-xl overflow-hidden hover:shadow-2xl transition-shadow duration-300"
          >
            {/* ✅ Clickable Image + Link */}
          
              <img
                src={d.service_img}
                alt={d.service_name}
                className="w-full h-48 object-cover"
              />
           

            <div className="p-4">
              <h2 className="text-xl font-semibold text-gray-800">
                {d.service_name}
              </h2>
              <p className="text-gray-600 text-sm mt-2 line-clamp-2">
                {d.description}
              </p>

              <Link
                href={`/services/${d.id}`}
                className="inline-block mt-3 text-blue-600 font-medium hover:underline"
              >
                View Details →
              </Link>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

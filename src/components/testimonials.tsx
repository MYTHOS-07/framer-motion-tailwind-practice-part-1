import React from "react";
import Marquee from "react-fast-marquee";
import { SectionHeading } from "./section-heading";

export const Testimonials = () => {
  const data = [
    {
      quote:
        "RAMe is so great with his work our projection was shut done with in the first day",
      name: "Elon Musk",
      avatar:
        "https://unsplash.com/photos/a-young-man-wearing-glasses-standing-in-front-of-a-mountain-MSepzbKFz10",
    },
    {
      quote:
        "The attention to detail and creativity made the entire experience smooth and impressive.",
      name: "Ava Johnson",
      avatar:
        "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=200&q=80",
    },
    {
      quote:
        "Fast, reliable, and incredibly professional throughout the whole project.",
      name: "Michael Chen",
      avatar:
        "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=200&q=80",
    },
    {
      quote:
        "Delivered exactly what we needed and went beyond expectations every step of the way.",
      name: "Sophia Patel",
      avatar:
        "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&w=200&q=80",
    },
    {
      quote:
        "Clear communication, great results, and a true partner in the process.",
      name: "James Anderson",
      avatar:
        "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=200&q=80",
    },
  ];

  return (
    <div className="shadow-section-inset px-4 py-10">
      <SectionHeading delay={0.8}>People Love my work</SectionHeading>
      <Marquee speed={20} pauseOnHover className="py-4">
        <div className="flex mask-[linear-gradient(to_right,transparent,white_10%,white_90%,transparent)] py-4">
          {data.map((item, idx) => (
            <TestimonialCard key={`testimonial-${idx}`} {...item} />
          ))}
        </div>
      </Marquee>
    </div>
  );
};

const TestimonialCard = ({
  quote,
  name,
  avatar,
}: {
  quote: string;
  name: string;
  avatar: string;
}) => {
  return (
    <div className="shadow-aceternity mx-4 flex h-50 w-full max-w-60 flex-col justify-between gap-4 rounded-xl p-4 transition duration-300 hover:shadow-md">
      <p className="text-sm text-neutral-700">{quote}</p>
      <div className="flex items-center gap-4">
        <img
          src={avatar}
          alt={name}
          className="size-4 rounded-full object-cover"
        />
        <p className="text-sm text-neutral-500">{name}</p>
      </div>
    </div>
  );
};

import React from "react";
import { TeamMember } from "./TeamMember";
import { ViewAllCard } from "./ViewAllCard";

const teamMembers = [
  {
    name: "Angga Setiawan",
    position: "Chief Executive Officer",
    location: "Shanghai, China",
    image: "src/images/profile-1.jpg",
  },
  {
    name: "Shayna Liza",
    position: "Product Manager",
    location: "Bali, Indonesia",
    image: "src/images/profile-2.jpg",
  },
  {
    name: "Bruno Oleo",
    position: "Customer Relations",
    location: "Orchard, Singapore",
    image: "src/images/profile-3.jpg",
  },
  {
    name: "Sami Kimi",
    position: "Senior 3D Designer",
    location: "Ho Chi Min, Vietnam",
    image: "src/images/profile-4.jpg",
  },
  {
    name: "Wibowo Putra",
    position: "Senior 3D Designer",
    location: "Ho Chi Min, Vietnam",
    image: "src/images/profile-5.jpg",
  },
  {
    name: "Putri Emily",
    position: "Chief Executive Officer",
    location: "Shanghai, China",
    image: "src/images/profile-6.jpg",
  },
  {
    name: "Yuyan Chin",
    position: "Product Manager",
    location: "Bali, Indonesia",
    image: "src/images/profile-7.jpg",
  },
];

export const Team: React.FC = () => {
  return (
    <section className="flex w-full flex-col items-center gap-2.5 min-h-[965px] box-border bg-[#F6F7FA] px-2.5 py-20 max-md:px-5 max-md:py-[60px] max-sm:px-[15px] max-sm:py-10">
      <div className="flex flex-col items-center gap-[30px] w-full max-w-[1130px] max-md:max-w-full">
        <header className="flex flex-col items-center gap-3.5">
          <div className="gap-2.5 text-white text-sm font-bold bg-[#007AFF] px-4 py-2 rounded-[50px] max-sm:text-xs max-sm:px-3 max-sm:py-1.5">
            OUR POWERFUL TEAM
          </div>
          <h1 className="text-[#080735] text-center text-4xl font-bold leading-[45px] max-md:text-[28px] max-md:leading-9 max-sm:text-2xl max-sm:leading-[30px]">
            <span>We Share Same Dreams</span>
            <br />
            <span>Change The World</span>
          </h1>
        </header>{" "}
        <div className="flex w-full items-start gap-[30px] max-md:flex-wrap max-md:gap-5 max-sm:flex-col max-sm:gap-[15px]">
          {teamMembers.slice(0, 4).map((member, index) => (
            <TeamMember
              key={index}
              name={member.name}
              position={member.position}
              location={member.location}
              image={member.image}
            />
          ))}
        </div>
        <div className="flex w-full items-start gap-[30px] max-md:flex-wrap max-md:gap-5 max-sm:flex-col max-sm:gap-[15px]">
          {teamMembers.slice(4, 7).map((member, index) => (
            <TeamMember
              key={index + 4}
              name={member.name}
              position={member.position}
              location={member.location}
              image={member.image}
            />
          ))}
          <ViewAllCard />
        </div>
      </div>
    </section>
  );
};

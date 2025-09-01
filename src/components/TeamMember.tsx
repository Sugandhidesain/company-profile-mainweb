import React from "react";
import { GlobeIcon } from "./ui/globe-icon";

interface TeamMemberProps {
  name: string;
  position: string;
  location: string;
  image: string;
}

export const TeamMember: React.FC<TeamMemberProps> = ({
  name,
  position,
  location,
  image,
}) => {
  return (
    <article className="flex flex-col items-center gap-[30px] flex-[1_0_0] box-border bg-white p-[30px] rounded-[20px] max-md:flex-[1_1_calc(50%_-_10px)] max-md:min-w-[280px] max-sm:flex-[1_1_100%] max-sm:min-w-[unset] max-sm:p-5">
      <div className="w-[100px] h-[100px] overflow-hidden rounded-full">
        <img
          src={image}
          alt={`${name} profile`}
          className="w-full h-full object-cover"
        />
      </div>
      <div className="flex flex-col items-center gap-1 w-full">
        <h3 className="w-full text-[#080735] text-center text-xl font-bold">
          {name}
        </h3>
        <p className="w-full text-[#848FA7] text-center text-base font-normal">
          {position}
        </p>
      </div>
      <div className="flex items-center gap-2.5">
        <GlobeIcon />
        <span className="text-[#312ECB] text-base font-bold">{location}</span>
      </div>
    </article>
  );
};

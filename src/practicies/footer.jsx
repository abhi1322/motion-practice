import { Github, Heart, Linkedin, Youtube } from "lucide-react";
import { div } from "motion/react-client";
import React from "react";

const Footer = () => {
  return (
    <div className="w-full">
      <div className="flex w-full items-end justify-between border border-dashed border-neutral-800 px-8 pb-8">
        <div>
          <p className="text-[20vh] font-bold text-neutral-950 uppercase drop-shadow-[0_.2px_1px_rgba(255,255,255,0.1)]">
            Leaf AI
          </p>
          <p className="w-md text-neutral-500">
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Voluptatum
            a obcaecati architecto cupiditate reprehenderit assumenda explicabo
            eveniet ratione dolore repellendus.
          </p>
        </div>
        <div>
          <ul className="flex gap-8 text-neutral-500">
            <li>
              <Github />
            </li>
            <li>
              <Linkedin />
            </li>
            <li>
              <Youtube />
            </li>
          </ul>
        </div>
      </div>
      <div className="flex items-center justify-center gap-2 py-6 text-neutral-800">
        <Heart />
        <p> made with love by Abhishek kumar</p>
      </div>
    </div>
  );
};

export default Footer;

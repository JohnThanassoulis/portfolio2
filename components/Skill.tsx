import { motion } from "framer-motion";
import React from "react";
import { urlFor } from "@/sanity";
import { Skill as Skills } from "@/typings";

type Props = {
    skill: Skills;
    directionLeft?: boolean;
    isMobile?: boolean;
};

function Skill({ skill, directionLeft, isMobile }: Props) {
    // Subtle animation settings
    const animationSettings = {
        initial: { x: directionLeft ? -30 : 30, opacity: 0 }, // Slight movement
        whileInView: { x: 0, opacity: 1 }, // Final state
        transition: { duration: 0.6 }, // Adjusted duration for smoothness
    };

    return (
        <motion.div
            className="group relative flex cursor-pointer"
            initial={animationSettings.initial}
            whileInView={animationSettings.whileInView}
            viewport={{ once: true }} // Trigger animation only once
            transition={animationSettings.transition}
            style={{ overflow: 'visible' }} // Ensure overflow is visible
        >
            <motion.img
                className="rounded-full border border-gray-500 object-cover w-20 h-20 md:w-24 md:h-24 xl:w-28 xl:h-28 filter group-hover:grayscale transition duration-300 ease-in-out"
                src={urlFor(skill.image).url()}
            />
            <div className="absolute opacity-0 group-hover:opacity-80 transition duration-300 ease-in-out group-hover:bg-white h-20 w-20 md:w-24 md:h-24 xl:w-28 xl:h-28 rounded-full z-0">
                <div className="flex items-center justify-center h-full">
                    <p className="text-2xl md:text-3xl font-bold text-black opacity-100">
                        {skill.progress}%
                    </p>
                </div>
            </div>
        </motion.div>
    );
}

export default Skill;

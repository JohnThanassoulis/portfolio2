import { motion } from "framer-motion";
import React from "react";
import { Experience } from "@/typings";
import { urlFor } from "@/sanity";

type Props = {
    experience: Experience;
};

function ExperienceCard({ experience }: Props) {
    return (
        <article
            className="flex flex-col rounded-lg items-center space-y-7 flex-shrink-0 w-[300px] sm:w-[400px] md:w-[500px] xl:w-[600px] snap-center bg-[#292929]
             p-5 sm:p-10 hover:opacity-100 cursor-pointer transition-opacity duration-200 overflow-hidden"
        >
            <motion.img
                initial={{ y: -100, opacity: 0 }}
                transition={{ duration: 1.2 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="w-24 h-24 sm:w-32 sm:h-32 rounded-full xl:w-[150px] xl:h-[150px] object-cover object-center"
                src={urlFor(experience?.companyImage).url()}
                alt=""
            />

            <div className="px-5 sm:px-10">
                <h4 className="text-xl sm:text-2xl md:text-4xl font-light">
                    {experience.company}
                </h4>
                <p className="text-lg sm:text-1xl md:text-2xl font-bold mt-1">
                    {experience.jobTitle}
                </p>
                <div className="flex space-x-2 my-2">
                    {experience.technologies?.map((technology) => (
                        <img
                            key={technology._id}
                            className="h-8 w-8 sm:h-10 sm:w-10 rounded-full"
                            src={urlFor(technology.image).url()}
                        />
                    ))}
                </div>
                <p className="uppercase py-5 text-gray-300">
                    {new Date(experience.dateStarted).toDateString()} -{" "}
                    {experience.isCurrentlyWorkingHere
                        ? "Present"
                        : new Date(experience.dateEnded).toDateString()}
                </p>

                <ul className="list-disc space-y-4 ml-5 text-sm sm:text-lg max-h-96 w-full pr-5">
                    {experience.points?.map((point, i) => (
                        <li key={i}>{point}</li>
                    ))}
                </ul>
            </div>
        </article>
    );
}

export default ExperienceCard;

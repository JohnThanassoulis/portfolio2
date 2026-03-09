import React from 'react'
import { Cursor, useTypewriter } from 'react-simple-typewriter'
import BackgroundCircles from './BackgroundCircles';
import Link from 'next/link';
import { motion } from 'framer-motion';
import {PageInfo} from "@/typings";
import {urlFor} from "@/sanity";
type Props = {
    pageInfo: PageInfo
};

export default function  Hero({pageInfo}: Props){
    const [text, count] = useTypewriter({
        words: [
       `Hi, The Name's Kaft`,
       "Guy-who-loves-Travelling.tsx",
       "<ButLovesToCodeMore/>",
        ],
        loop: true,
        delaySpeed: 2000,
    });
    return (
        <div className={"h-screen flex flex-col space-y-8 items-center justify-center text-center overflow-hidden"}>
            <BackgroundCircles />
            <img
                className={"relative rounded-full h-32 w-32 mx-auto object-cover"}
                src={urlFor(pageInfo.heroImage).url()} alt={"Profile Image"}
            />
            <div className={"z-20"}>
                <h2 className={"text-sm uppercase text-gray-500 pb-2 tracking-[10px] md:tracking-[15px]"}>{pageInfo.role}</h2>
                <h1 className={"text-2xl md:text-5xl lg:6xl font-semibold scroll-px-10"}>
                    <span className={"mr-3"}>{text}</span>
                    <Cursor cursorColor={"#F7AB0A"}/>
                </h1>

                <div className={"pt-2"}>
                   <div>
                       <Link href  ={"#about"}>
                           <button className={"heroButton pr-2 pl-2"}>About</button>
                       </Link>
                       <Link href={"#experience"}>
                           <button className={"heroButton pr-2 pl-2"}>Experience</button>
                       </Link>
                       <Link href={"#skills"}>
                           <button className={"heroButton pr-2 pl-2"}>Skills</button>
                       </Link>
                       <Link href={"#projects"}>
                           <button className={"heroButton pr-2 pl-2"}>Projects</button>
                       </Link>
                   </div>

                </div>
            </div>
        </div>
    )
}
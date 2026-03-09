import { motion } from 'framer-motion'
import React from 'react'
import {PageInfo} from "@/typings";

type Props = {
};
function BackgroundCircles() {
    return (
        <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: [1, 2,2,3,1], scale: [1, 2, 2, 3, 1], borderRadius: ["20%", "20%", "50%" ,"80%" ,"20%"] }}
            transition={{duration: 2.5}}
            className={"relative flex justify-center items-center"}>
            <div className={" absolute border [#333333] rounded-full h-[200px] w-[200px] mt-52 animate-ping "}/>
            <div className={" absolute border [#333333] rounded-full h-[300px] w-[300px] mt-52 "}/>
            <div className={" absolute border [#333333] rounded-full h-[300px] w-[300px] mt-52 "}/>
            <div className={"rounded-full border border-[#F7AB0A] opacity-20 h-[650px] w-[650px] absolute mt-52 animate-pulse"}/>
            <div className={" absolute border [#333333] rounded-full h-[800px] w-[800px] mt-52 "}/>
        </motion.div>
    )
}

export default BackgroundCircles

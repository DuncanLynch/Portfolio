'use client'
import Name from "@/components/home/Name";
import Navbar from "@/components/navbar/Navbar";
import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import ResumeLink from "@/components/home/ResumeLink";

export default function page(){
    const [run, setRun] = useState(false);
    return (
        <main className="flex w-screen h-screen justify-center items-center">
            <div className="flex flex-col items-center justify-center gap-2">
                <Name setRun={setRun}></Name>
                <motion.div className=""
                initial={{opacity: 0, y: 100}}
                animate={{opacity: 1, y: 0}}
                transition={{delay: 5, duration: 2}}
                >
                    <ResumeLink></ResumeLink>
                </motion.div>
            </div>
        </main>
    );
}
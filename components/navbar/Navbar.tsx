'use client'
import { AnimatePresence, motion } from "framer-motion";
import NavbarButton from "./NavbarButton";
import { ThemeToggle } from "../themetoggle";
import { useEffect, useState } from "react";



export default function Navbar() {
    const [hasMounted, setHasMounted] = useState(false);

    useEffect(() => {
        setTimeout(() => {}, 5000)
        setHasMounted(true);
    }, []);
    return (
                <motion.div
                    initial={{opacity: 1}}
                    animate={{ opacity: 1   }}
                    transition={{ duration: 2, delay: 5 }}
                    className="fixed flex justify-between top-0 left-0 p-4 h-[8vh] w-full z-30 "
                    style={{
                        maskImage: "linear-gradient(to bottom, black 90%, transparent 100%)",
                        backdropFilter: "blur(2px)",
                        WebkitBackdropFilter: "blur(12px)",
                    }}
                >
                    <div>
                        <ThemeToggle></ThemeToggle>
                    </div>
                    <div className="flex flex-row gap-16 pr-10">
                        <NavbarButton name="Home" href="/" ></NavbarButton>
                        <NavbarButton name="About" href="/about" ></NavbarButton>
                        <NavbarButton name="Projects" href="/projects" ></NavbarButton>
                        <NavbarButton name="Contact Me" href="/contact" ></NavbarButton>
                    </div>
                </motion.div>
    );
}

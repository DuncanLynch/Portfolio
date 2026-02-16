import { motion } from "framer-motion";
import { DownloadCloudIcon } from "lucide-react";

export default function ResumeLink( ) {
    return (
            <motion.a className=" flex text-text flex-row bg-surface border-border border rounded-lg p-2 gap-2 h-fit w-fit"
            download
            whileHover={{scale: 1.05, boxShadow: "0 1px 6px var(--ring), 0 1px 16px var(--ring)", transition: {duration: 0.5}}}
            initial={{boxShadow: "0 0 1px var(--ring)", scale: 1}}
            animate={{
                boxShadow: [
                    "0 1px 4px var(--ring)",
                    "0 1px 8px var(--ring)",
                    "0 1px 4px var(--ring)"
                ],
                scale: [1,1.01,1]
            }}
            transition={{duration: 2, repeat: Infinity}}
            href={"/resume.pdf"}
            >
            RESUME
            <motion.span
            initial={{color: "var(--primary)", y: 0, scale: 1}}
            animate={{textShadow: "0 2 8px var(--accent)", y: [-2,0,2,0,-2], scale: [1,1.09,1,1.09,1]}}
            transition={{repeat: Infinity, duration: 5}}
            >
                <DownloadCloudIcon></DownloadCloudIcon>
            </motion.span>
        </motion.a>
    );
}
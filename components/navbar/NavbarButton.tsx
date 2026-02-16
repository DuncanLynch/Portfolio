import { motion } from "framer-motion";
import { usePathname } from "next/navigation";

export default function NavbarButton({href, name}: {href: string, name: string}) {
    const pathname = usePathname()

    return (
        <motion.a
        href={href === pathname ? undefined : href}
        whileHover={href === pathname ? {} : {scale: 1.01, y: -5}}
        className=" relative text-3xl text-shadow-accent text-shadow-xs text-text font-bold rounded cursor-pointer "
        >
            {name}
            {href === pathname && 
                <motion.div
                className={`h-1 bg-accent`}
                style={{ transformOrigin: 'left' }}
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ duration: 0.5, ease: 'easeIn' }}
                ></motion.div>
            }
        </motion.a>
    )
}
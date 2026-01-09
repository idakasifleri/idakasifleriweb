'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { motion } from 'framer-motion';
import clsx from 'clsx';

export default function NavLink({ href, children }: { href: string; children: React.ReactNode }) {
    const pathname = usePathname();
    const isActive = pathname === href;

    return (
        <Link
            href={href}
            className={clsx(
                "relative px-4 py-2 text-sm font-medium transition-colors hover:text-neon-cyan",
                isActive ? "text-neon-cyan" : "text-zinc-400"
            )}
        >
            {isActive && (
                <motion.span
                    layoutId="nav-pill"
                    className="absolute inset-0 bg-forest-500/10 rounded-full border border-forest-500/20"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                />
            )}
            <span className="relative z-10">{children}</span>
        </Link>
    );
}

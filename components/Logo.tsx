import { Leaf, Cpu } from 'lucide-react';
import Link from 'next/link';

export default function Logo() {
    return (
        <Link href="/" className="flex items-center gap-2 group">
            <div className="relative flex items-center justify-center w-10 h-10 rounded-xl bg-forest-800/50 border border-forest-500/30 group-hover:border-neon-cyan/50 transition-colors">
                <Leaf className="w-5 h-5 text-forest-500 absolute -translate-x-1 translate-y-1 group-hover:text-neon-cyan/80 transition-colors" />
                <Cpu className="w-5 h-5 text-neon-cyan absolute translate-x-1 -translate-y-1 opacity-80 group-hover:opacity-100 transition-opacity" />
            </div>
            <span className="text-xl font-bold tracking-tight text-white">
                ida<span className="text-neon-cyan">kaşifleri</span>
            </span>
        </Link>
    );
}

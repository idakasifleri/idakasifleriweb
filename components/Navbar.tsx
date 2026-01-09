import Logo from './Logo';
import NavLink from './NavLink';

export default function Navbar() {
    return (
        <header className="fixed top-0 left-0 right-0 z-50 border-b border-white/5 bg-cyber-black/80 backdrop-blur-md">
            <div className="container mx-auto px-4 h-16 flex items-center justify-between">
                <Logo />

                <nav className="hidden md:flex items-center gap-1">
                    <NavLink href="/">ANASAYFA</NavLink>
                    <NavLink href="/about">HAKKIMIZDA</NavLink>
                    <NavLink href="/blog">BLOG</NavLink>
                    <NavLink href="/contact">İLETİŞİM</NavLink>
                </nav>

                {/* Mobile Menu Button - Todo */}
                <button className="md:hidden text-white/70 hover:text-white">
                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="4" x2="20" y1="12" y2="12" /><line x1="4" x2="20" y1="6" y2="6" /><line x1="4" x2="20" y1="18" y2="18" /></svg>
                </button>
            </div>
        </header>
    );
}

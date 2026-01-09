import Logo from './Logo';

export default function Footer() {
    return (
        <footer className="border-t border-white/5 bg-cyber-gray mt-20">
            <div className="container mx-auto px-4 py-12">
                <div className="flex flex-col md:flex-row justify-between items-center gap-8">
                    <div className="flex flex-col items-center md:items-start gap-4">
                        <Logo />
                        <p className="text-zinc-500 text-sm max-w-xs text-center md:text-left">
                            Doğa ile teknolojiyi birleştirerek geleceğin kaşiflerini yetiştiriyoruz.
                        </p>
                    </div>

                    <div className="flex gap-8 text-sm text-zinc-400">
                        <a href="#" className="hover:text-neon-cyan transition-colors">Instagram</a>
                        <a href="#" className="hover:text-neon-cyan transition-colors">Twitter</a>
                        <a href="#" className="hover:text-neon-cyan transition-colors">Youtube</a>
                    </div>
                </div>

                <div className="mt-12 pt-8 border-t border-white/5 text-center text-xs text-zinc-600">
                    &copy; {new Date().getFullYear()} İda Kaşifleri. Tüm hakları saklıdır.
                </div>
            </div>
        </footer>
    );
}

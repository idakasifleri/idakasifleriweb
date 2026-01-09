import { Terminal, Users, Globe } from 'lucide-react';

export default function About() {
    return (
        <div className="container mx-auto px-4 py-20">
            <div className="max-w-4xl mx-auto space-y-20">
                {/* Intro */}
                <section className="text-center space-y-6">
                    <h1 className="text-4xl md:text-5xl font-bold tracking-tight text-white">
                        Biz Kimiz?
                    </h1>
                    <p className="text-xl text-zinc-400">
                        Kazdağları'nın eteklerinde, teknolojiyi doğayla harmanlayan küçük kaşifleriz.
                    </p>
                </section>

                {/* Mission / Vision Cards */}
                <div className="grid md:grid-cols-3 gap-8">
                    <div className="p-6 rounded-2xl bg-cyber-gray border border-white/5 hover:border-forest-500/50 transition-colors group">
                        <Terminal className="w-10 h-10 text-neon-cyan mb-4 group-hover:scale-110 transition-transform" />
                        <h3 className="text-xl font-bold text-white mb-2">Kodluyoruz</h3>
                        <p className="text-zinc-400">Arduino ile devreler kuruyor, sensörler ile doğanın dilini dijitale çeviriyoruz.</p>
                    </div>
                    <div className="p-6 rounded-2xl bg-cyber-gray border border-white/5 hover:border-forest-500/50 transition-colors group">
                        <Globe className="w-10 h-10 text-forest-500 mb-4 group-hover:scale-110 transition-transform" />
                        <h3 className="text-xl font-bold text-white mb-2">Keşfediyoruz</h3>
                        <p className="text-zinc-400">Doğa yürüyüşleri yapıyor, endemik bitkileri tanıyor ve ekosistemi gözlemliyoruz.</p>
                    </div>
                    <div className="p-6 rounded-2xl bg-cyber-gray border border-white/5 hover:border-forest-500/50 transition-colors group">
                        <Users className="w-10 h-10 text-neon-blue mb-4 group-hover:scale-110 transition-transform" />
                        <h3 className="text-xl font-bold text-white mb-2">Paylaşıyoruz</h3>
                        <p className="text-zinc-400">Öğrendiklerimizi blog yazıları ve projelerle sergileyerek ilham veriyoruz.</p>
                    </div>
                </div>

                {/* Story Section */}
                <section className="bg-gradient-to-br from-forest-900/20 to-cyber-black p-8 rounded-3xl border border-forest-500/20">
                    <h2 className="text-3xl font-bold text-white mb-6">Hikayemiz</h2>
                    <div className="space-y-4 text-zinc-300 leading-relaxed font-light">
                        <p>
                            İda Kaşifleri, 8-12 yaş grubundaki meraklı zihinlerin bir araya gelmesiyle doğdu.
                            Teknolojinin sadece ekranlardan ibaret olmadığını, doğayı anlamak ve korumak için
                            güçlü bir araç olabileceğini göstermek istedik.
                        </p>
                        <p>
                            Her hafta sonu bir yandan Arduino setlerimizi kurcalarken, diğer yandan Kazdağları'nın
                            eşsiz florasında keşiflere çıkıyoruz. Toprağa dokunuyor, kod yazıyor ve geleceği
                            bugünden inşa ediyoruz.
                        </p>
                    </div>
                </section>
            </div>
        </div>
    );
}

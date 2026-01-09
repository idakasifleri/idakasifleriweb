import { Mail, MapPin, Phone } from 'lucide-react';

export default function Contact() {
    return (
        <div className="container mx-auto px-4 py-20 bg-cyber-black">
            <div className="max-w-4xl mx-auto">
                <h1 className="text-4xl md:text-5xl font-bold tracking-tight text-white mb-12 text-center">
                    İletişim
                </h1>

                <div className="grid md:grid-cols-2 gap-12">
                    {/* Contact Info */}
                    <div className="space-y-8">
                        <div className="flex items-start gap-4">
                            <div className="p-3 rounded-lg bg-forest-900/30 text-forest-500">
                                <MapPin className="w-6 h-6" />
                            </div>
                            <div>
                                <h3 className="text-lg font-bold text-white">Konum</h3>
                                <p className="text-zinc-400">Kazdağları Etekleri, Edremit / Balıkesir</p>
                            </div>
                        </div>

                        <div className="flex items-start gap-4">
                            <div className="p-3 rounded-lg bg-forest-900/30 text-forest-500">
                                <Mail className="w-6 h-6" />
                            </div>
                            <div>
                                <h3 className="text-lg font-bold text-white">E-posta</h3>
                                <p className="text-zinc-400">iletisim@idakasifleri.com</p>
                            </div>
                        </div>

                        <div className="flex items-start gap-4">
                            <div className="p-3 rounded-lg bg-forest-900/30 text-forest-500">
                                <Phone className="w-6 h-6" />
                            </div>
                            <div>
                                <h3 className="text-lg font-bold text-white">Telefon</h3>
                                <p className="text-zinc-400">+90 555 123 45 67</p>
                            </div>
                        </div>
                    </div>

                    {/* Contact Form (Static for now) */}
                    <form className="space-y-4 p-8 bg-cyber-gray/50 rounded-2xl border border-white/5">
                        <div>
                            <label className="block text-sm font-medium text-zinc-400 mb-2">Adınız</label>
                            <input type="text" className="w-full bg-cyber-black border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-neon-cyan transition-colors" placeholder="Adınız Soyadınız" />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-zinc-400 mb-2">E-posta</label>
                            <input type="email" className="w-full bg-cyber-black border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-neon-cyan transition-colors" placeholder="ornek@email.com" />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-zinc-400 mb-2">Mesajınız</label>
                            <textarea rows={4} className="w-full bg-cyber-black border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-neon-cyan transition-colors" placeholder="Mesajınız..."></textarea>
                        </div>
                        <button type="button" className="w-full bg-forest-600 hover:bg-forest-500 text-white font-bold py-3 rounded-lg transition-colors">
                            Gönder
                        </button>
                    </form>
                </div>
            </div>
        </div>
    );
}

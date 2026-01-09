import { client } from '@/sanity/lib/client';
import { urlFor } from '@/sanity/lib/image';
import Link from 'next/link';
import Image from 'next/image';
import { Calendar } from 'lucide-react';

async function getPosts() {
    const query = `*[_type == "post"] | order(publishedAt desc) {
    _id,
    title,
    slug,
    mainImage,
    publishedAt,
    "authorName": author->name
  }`;
    try {
        return await client.fetch(query);
    } catch (error) {
        console.error("Sanity fetch failed (likely missing env vars):", error);
        return [];
    }
}

export const revalidate = 60; // 60 seconds

export default async function BlogPage() {
    const posts = await getPosts();

    return (
        <div className="container mx-auto px-4 py-20 min-h-screen">
            <h1 className="text-4xl md:text-5xl font-bold tracking-tight text-white mb-12 text-center">
                Blog & Günce
            </h1>

            {posts.length === 0 ? (
                <div className="text-center py-20 bg-cyber-gray/30 rounded-3xl border border-white/5">
                    <h2 className="text-2xl text-zinc-400 mb-4">Henüz yazı bulunmuyor.</h2>
                    <p className="text-zinc-500">Çok yakında keşiflerimizi burada paylaşacağız.</p>
                </div>
            ) : (
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {posts.map((post: any) => (
                        <Link href={`/blog/${post.slug.current}`} key={post._id} className="group block bg-cyber-gray rounded-2xl overflow-hidden border border-white/5 hover:border-neon-cyan/50 transition-colors">
                            {/* Image */}
                            <div className="relative h-48 w-full overflow-hidden">
                                {post.mainImage ? (
                                    <Image
                                        src={urlFor(post.mainImage).width(800).height(400).url()}
                                        alt={post.title}
                                        fill
                                        className="object-cover group-hover:scale-105 transition-transform duration-500"
                                    />
                                ) : (
                                    <div className="w-full h-full bg-forest-900/50 flex items-center justify-center text-forest-500">
                                        {/* Placeholder pattern */}
                                        <svg width="40" height="40" viewBox="0 0 40 40" className="opacity-20"><path d="M0 0h40v40H0z" fill="none" /><path d="M0 40L40 0H20L0 20M40 40V20L20 40" fill="currentColor" /></svg>
                                    </div>
                                )}
                            </div>

                            {/* Content */}
                            <div className="p-6">
                                <div className="flex items-center gap-2 text-xs text-zinc-500 mb-3">
                                    <Calendar className="w-3 h-3" />
                                    {new Date(post.publishedAt || Date.now()).toLocaleDateString('tr-TR')}
                                </div>
                                <h2 className="text-xl font-bold text-white mb-2 group-hover:text-neon-cyan transition-colors line-clamp-2">
                                    {post.title}
                                </h2>
                                {post.authorName && (
                                    <p className="text-sm text-zinc-400 mt-4">Yazar: {post.authorName}</p>
                                )}
                            </div>
                        </Link>
                    ))}
                </div>
            )}
        </div>
    );
}

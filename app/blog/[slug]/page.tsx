import { client } from '@/sanity/lib/client';
import { urlFor } from '@/sanity/lib/image';
import Image from 'next/image';
import { PortableText } from 'next-sanity';
import { Calendar, User } from 'lucide-react';
import { notFound } from 'next/navigation';

async function getPost(slug: string) {
    const query = `*[_type == "post" && slug.current == $slug][0] {
    _id,
    title,
    mainImage,
    publishedAt,
    body,
    "authorName": author->name,
    "authorImage": author->image
  }`;
    try {
        return await client.fetch(query, { slug });
    } catch (error) {
        console.error("Sanity post fetch failed:", error);
        return null;
    }
}

export const revalidate = 60;

export default async function BlogPostPage({ params }: { params: { slug: string } }) {
    const post = await getPost(params.slug);

    if (!post) {
        notFound();
    }

    return (
        <article className="min-h-screen pb-20">
            {/* Hero Image */}
            <div className="relative h-[50vh] w-full">
                {post.mainImage ? (
                    <Image
                        src={urlFor(post.mainImage).width(1920).height(1080).url()}
                        alt={post.title}
                        fill
                        className="object-cover"
                        priority
                    />
                ) : (
                    <div className="w-full h-full bg-forest-900/20" />
                )}
                <div className="absolute inset-0 bg-gradient-to-t from-cyber-black via-cyber-black/50 to-transparent" />

                <div className="absolute bottom-0 left-0 right-0 p-4 pb-12">
                    <div className="container mx-auto">
                        <h1 className="text-4xl md:text-6xl font-bold text-white mb-4 max-w-4xl leading-tight">
                            {post.title}
                        </h1>
                        <div className="flex items-center gap-6 text-zinc-300">
                            <div className="flex items-center gap-2">
                                <Calendar className="w-4 h-4 text-neon-cyan" />
                                <span>{new Date(post.publishedAt || Date.now()).toLocaleDateString('tr-TR')}</span>
                            </div>
                            {post.authorName && (
                                <div className="flex items-center gap-2">
                                    {post.authorImage && (
                                        <div className="relative w-6 h-6 rounded-full overflow-hidden">
                                            <Image src={urlFor(post.authorImage).width(50).height(50).url()} fill alt={post.authorName} />
                                        </div>
                                    )}
                                    {!post.authorImage && <User className="w-4 h-4 text-forest-500" />}
                                    <span>{post.authorName}</span>
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            </div>

            {/* Content */}
            <div className="container mx-auto px-4 mt-12 max-w-3xl">
                <div className="prose prose-invert prose-lg prose-forest max-w-none">
                    <PortableText value={post.body} />
                </div>
            </div>
        </article>
    );
}

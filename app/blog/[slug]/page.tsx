import { getPostBySlug, getAllPosts } from "@/lib/blog";
import { notFound } from "next/navigation";
import { Section } from "@/components/ui/section";
import ReactMarkdown from "react-markdown";
import { Badge } from "@/components/ui/badge";
import Link from "next/link";
import Image from "next/image";
import { ChevronLeft, Calendar, User, Clock } from "lucide-react";
import { Button } from "@/components/ui/button";

// Static Params for generating all pages at build time
export function generateStaticParams() {
    const posts = getAllPosts();
    return posts.map((post) => ({
        slug: post.slug,
    }));
}

export default function BlogPostPage({ params }: { params: { slug: string } }) {
    const post = getPostBySlug(params.slug);

    if (!post) {
        notFound();
    }

    return (
        <main className="pt-32 pb-20 min-h-screen">
            <Section className="max-w-4xl mx-auto">
                <Link href="/blog">
                    <Button variant="ghost" className="mb-8 pl-0 hover:bg-transparent hover:text-primary transition-colors">
                        <ChevronLeft className="mr-2 h-4 w-4" /> Back to Insights
                    </Button>
                </Link>

                <div className="space-y-6 mb-12 text-center">
                    <div className="flex gap-2 justify-center">
                        {post.tags.map(tag => (
                            <Badge key={tag} variant="secondary" className="px-3 py-1 text-sm bg-primary/10 text-primary border-primary/20">
                                {tag}
                            </Badge>
                        ))}
                    </div>
                    <h1 className="text-4xl md:text-6xl font-bold tracking-tighter leading-tight">
                        {post.title}
                    </h1>

                    <div className="flex items-center justify-center gap-6 text-muted-foreground text-sm md:text-base">
                        <div className="flex items-center gap-2">
                            <User className="w-4 h-4" />
                            <span className="font-medium text-foreground">{post.author}</span>
                        </div>
                        <div className="flex items-center gap-2">
                            <Calendar className="w-4 h-4" />
                            {post.date}
                        </div>
                        <div className="flex items-center gap-2">
                            <Clock className="w-4 h-4" />
                            5 min read
                        </div>
                    </div>
                </div>

                <div className="relative aspect-video rounded-3xl overflow-hidden mb-16 border border-white/10 shadow-2xl">
                    <Image
                        src={post.image}
                        alt={post.title}
                        fill
                        className="object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
                </div>

                <article className="prose prose-invert prose-lg md:prose-xl mx-auto
            prose-headings:font-bold prose-headings:tracking-tight
            prose-a:text-primary prose-a:no-underline hover:prose-a:underline
            prose-strong:text-foreground
            prose-blockquote:border-l-primary prose-blockquote:bg-white/5 prose-blockquote:py-2 prose-blockquote:px-6 prose-blockquote:rounded-r-lg prose-blockquote:not-italic
            prose-li:marker:text-primary
            prose-img:rounded-2xl prose-img:border prose-img:border-white/10"
                >
                    <ReactMarkdown>{post.content}</ReactMarkdown>
                </article>

                <div className="border-t border-white/10 mt-16 pt-12 text-center">
                    <h3 className="text-2xl font-bold mb-6">Enjoyed this article?</h3>
                    <Button size="lg" className="rounded-full px-8">
                        Subscribe to our Newsletter
                    </Button>
                </div>
            </Section>
        </main>
    );
}

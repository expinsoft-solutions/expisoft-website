import { BLOG_POSTS } from "@/lib/blog-data";
import { Section } from "@/components/ui/section";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { ArrowLeft, Calendar, User } from "lucide-react";
import { notFound } from "next/navigation";
import ReactMarkdown from "react-markdown";

export function generateStaticParams() {
    return BLOG_POSTS.map((post) => ({
        slug: post.slug,
    }));
}

export default function BlogPostPage({ params }: { params: { slug: string } }) {
    const post = BLOG_POSTS.find((p) => p.slug === params.slug);

    if (!post) {
        notFound();
    }

    return (
        <main className="pt-24 min-h-screen">
            <Section className="max-w-4xl mx-auto">
                <Link href="/blog" className="inline-flex items-center text-muted-foreground hover:text-primary mb-8 transition-colors">
                    <ArrowLeft className="mr-2 h-4 w-4" /> Back to Insights
                </Link>

                <div className="space-y-6 mb-12">
                    <h1 className="text-4xl md:text-6xl font-bold tracking-tighter">{post.title}</h1>
                    <div className="flex items-center gap-6 text-muted-foreground">
                        <span className="flex items-center gap-2"><Calendar className="w-4 h-4" /> {post.date}</span>
                        <span className="flex items-center gap-2"><User className="w-4 h-4" /> {post.author}</span>
                    </div>
                </div>

                <article className="prose prose-invert prose-lg max-w-none">
                    <ReactMarkdown>{post.content}</ReactMarkdown>
                </article>

                <div className="mt-16 pt-8 border-t border-border">
                    <div className="bg-muted/30 rounded-2xl p-8 text-center space-y-4">
                        <h3 className="text-2xl font-bold">Ready to transform your business?</h3>
                        <p className="text-muted-foreground">Let&apos;s discuss how we can apply these insights to your project.</p>
                        <Button size="lg" asChild>
                            <Link href="/contact">Get in Touch</Link>
                        </Button>
                    </div>
                </div>
            </Section>
        </main>
    );
}

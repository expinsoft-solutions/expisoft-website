import { BLOG_POSTS } from "@/lib/blog-data";
import { Section } from "@/components/ui/section";
import { SpotlightCard } from "@/components/ui/spotlight-card";
import { CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import Link from "next/link";
import { Calendar, User } from "lucide-react";

export default function BlogPage() {
    return (
        <main className="pt-24 min-h-screen">
            <Section className="text-center space-y-4">
                <h1 className="text-5xl md:text-7xl font-bold tracking-tighter">Insights</h1>
                <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
                    Thoughts, trends, and strategies from the minds at EXPINSOFT.
                </p>
            </Section>

            <Section>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {BLOG_POSTS.map((post) => (
                        <Link key={post.slug} href={`/blog/${post.slug}`}>
                            <SpotlightCard className="h-full group hover:border-primary/50 transition-colors duration-500">
                                <div className="h-48 bg-muted/50 rounded-t-xl overflow-hidden relative">
                                    {/* eslint-disable-next-line @next/next/no-img-element */}
                                    <img
                                        src={post.coverImage}
                                        alt={post.title}
                                        className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                                    />
                                    <div className="absolute inset-0 bg-gradient-to-t from-background via-background/20 to-transparent opacity-80" />
                                    <div className="absolute bottom-4 left-4 right-4">
                                        <div className="flex items-center gap-4 text-xs text-muted-foreground mb-2">
                                            <span className="flex items-center gap-1"><Calendar className="w-3 h-3" /> {post.date}</span>
                                            <span className="flex items-center gap-1"><User className="w-3 h-3" /> {post.author}</span>
                                        </div>
                                    </div>
                                </div>
                                <CardHeader>
                                    <CardTitle className="text-xl group-hover:text-primary transition-colors">{post.title}</CardTitle>
                                    <CardDescription className="line-clamp-3">
                                        {post.excerpt}
                                    </CardDescription>
                                </CardHeader>
                            </SpotlightCard>
                        </Link>
                    ))}
                </div>
            </Section>
        </main>
    );
}

import { getAllPosts } from "@/lib/blog";
import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card";
import { Section } from "@/components/ui/section";
import { Badge } from "@/components/ui/badge";
import Link from "next/link";
import Image from "next/image";
import { Calendar, User } from "lucide-react";

export default function BlogIndex() {
    const posts = getAllPosts();

    return (
        <main className="pt-32 min-h-screen">
            <Section className="text-center mb-16">
                <h1 className="text-5xl md:text-7xl font-bold tracking-tighter mb-6">
                    Insights
                </h1>
                <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
                    Thoughts on technology, design, and the future of digital product development.
                </p>
            </Section>

            <Section>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {posts.map((post) => (
                        <Link key={post.slug} href={`/blog/${post.slug}`} className="group block">
                            <Card className="h-full bg-card/50 border-white/10 overflow-hidden hover:border-primary/50 transition-colors duration-300 backdrop-blur-sm">
                                <div className="aspect-video relative overflow-hidden">
                                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent z-10" />
                                    <Image
                                        src={post.image}
                                        alt={post.title}
                                        fill
                                        className="object-cover transition-transform duration-500 group-hover:scale-105"
                                    />
                                </div>
                                <CardHeader className="space-y-2">
                                    <div className="flex gap-2 mb-2">
                                        {post.tags.slice(0, 2).map(tag => (
                                            <Badge key={tag} variant="secondary" className="bg-primary/10 text-primary border-primary/20 hover:bg-primary/20">
                                                {tag}
                                            </Badge>
                                        ))}
                                    </div>
                                    <h3 className="text-2xl font-bold group-hover:text-primary transition-colors line-clamp-2">
                                        {post.title}
                                    </h3>
                                </CardHeader>
                                <CardContent>
                                    <p className="text-muted-foreground line-clamp-3">
                                        {post.excerpt}
                                    </p>
                                </CardContent>
                                <CardFooter className="flex justify-between text-sm text-muted-foreground border-t border-white/5 pt-4 mt-auto">
                                    <div className="flex items-center gap-2">
                                        <User className="w-4 h-4" />
                                        {post.author}
                                    </div>
                                    <div className="flex items-center gap-2">
                                        <Calendar className="w-4 h-4" />
                                        {post.date}
                                    </div>
                                </CardFooter>
                            </Card>
                        </Link>
                    ))}
                </div>
            </Section>
        </main>
    );
}

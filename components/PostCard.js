import Link from "next/link";
export default function PostCard({post}){return <article className="post-card"><div className="post-card-top"><span className="post-number">{String(post.id).padStart(2,"0")}</span><span>Article</span></div><h2><Link href={`/posts/${post.id}`}>{post.title}</Link></h2><p className="post-excerpt">{post.body}</p></article>;}

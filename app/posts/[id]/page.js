import Link from "next/link";
import {notFound} from "next/navigation";
import {getPostById} from "@/lib/posts";
export async function generateMetadata({params}){const {id}=await params;const post=await getPostById(id);return {title:post?post.title:"Post not found",description:post?.body?.slice(0,155)||"This post could not be found."};}
export default async function PostDetailsPage({params}){const {id}=await params;const post=await getPostById(id);if(!post)notFound();return <article className="post-detail"><Link className="back-link" href="/">← Back to all posts</Link><div className="post-detail-meta"><span className="post-category">ARTICLE</span><span>Post #{post.id}</span></div><h1 className="detail-title">{post.title}</h1><div className="detail-divider"/><p className="detail-body">{post.body}</p></article>;}

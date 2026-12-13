import PostList from "@/components/PostList";
import {getPosts} from "@/lib/posts";
export const metadata={title:"Home",description:"Explore the latest posts."};
export default async function HomePage(){const posts=await getPosts();return <section aria-labelledby="page-title"><div className="page-intro"><p className="eyebrow">THE BLOG</p><h1 id="page-title">Latest stories</h1><p className="page-description">A collection of thoughts, ideas, and useful reads.</p></div><PostList posts={posts.slice(0,5)}/></section>;}

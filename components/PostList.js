import PostCard from "@/components/PostCard";
export default function PostList({posts}){if(!posts?.length)return <p>No posts are available right now.</p>;return <div className="post-list">{posts.map(post=><PostCard key={post.id} post={post}/>)}</div>;}

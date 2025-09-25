import PostFeedShell from "@/components/post/PostFeedShell";
import PostsList from "@/components/post/PostsList";

export default function Home() {
  return (
    <PostFeedShell
      title="Home"
      description="Recent posts from all communities"
    >
      <PostsList />
    </PostFeedShell>
  );
}

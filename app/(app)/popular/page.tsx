import PostFeedShell from "@/components/post/PostFeedShell";
import PostsList from "@/components/post/PostsList";

export default function PopularPage() {
  return (
    <PostFeedShell
      title="Popular"
      description="Top posts ranked by community votes"
    >
      <PostsList sortOrder="popular" />
    </PostFeedShell>
  );
}

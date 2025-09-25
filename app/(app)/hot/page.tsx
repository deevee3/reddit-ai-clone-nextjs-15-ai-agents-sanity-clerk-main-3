import PostFeedShell from "@/components/post/PostFeedShell";
import PostsList from "@/components/post/PostsList";

export default function HotPage() {
  return (
    <PostFeedShell
      title="Hot / Controversial"
      description="Trending posts based on recent community activity"
    >
      <PostsList sortOrder="hot" timeframe="day" />
    </PostFeedShell>
  );
}

import {
  getPosts,
  PostSort,
} from "@/sanity/lib/post/getPosts";
import { currentUser } from "@clerk/nextjs/server";
import Post from "./Post";
import { GetAllPostsQueryResult } from "@/sanity.types";

interface PostsListProps {
  sortOrder?: PostSort;
  timeframe?: "day" | "week" | "month" | "year" | "all";
}

async function PostsList({ sortOrder = "new", timeframe }: PostsListProps) {
  const posts = (await getPosts({ sortOrder, timeframe })) as GetAllPostsQueryResult;
  const user = await currentUser();

  return (
    <div className="space-y-4">
      {posts.map((post) => (
        <Post key={post._id} post={post} userId={user?.id || null} />
      ))}
    </div>
  );
}

export default PostsList;

import { sanityFetch } from "../live";
import { defineQuery } from "groq";

export type PostSort = "new" | "popular" | "hot";

interface GetPostsOptions {
  sortOrder?: PostSort;
  subredditId?: string;
  timeframe?: "day" | "week" | "month" | "year" | "all";
}

const getTimeframeFilter = (timeframe?: GetPostsOptions["timeframe"]) => {
  switch (timeframe) {
    case "day":
      return "dateTime(publishedAt) >= dateTime(now()) - 1*24*60*60";
    case "week":
      return "dateTime(publishedAt) >= dateTime(now()) - 7*24*60*60";
    case "month":
      return "dateTime(publishedAt) >= dateTime(now()) - 30*24*60*60";
    case "year":
      return "dateTime(publishedAt) >= dateTime(now()) - 365*24*60*60";
    default:
      return "true";
  }
};

const orderByClause = (sortOrder: PostSort) => {
  switch (sortOrder) {
    case "popular":
    case "hot":
      return "| order(coalesce(popularity, 0) desc, publishedAt desc)";
    default:
      return "| order(publishedAt desc)";
  }
};

export async function getPosts(options: GetPostsOptions = {}) {
  const { sortOrder = "new", subredditId, timeframe } = options;

  const timeframeFilter = getTimeframeFilter(timeframe);

  const getAllPostsQuery = defineQuery(`*[_type == "post" && isDeleted != true && ${
    timeframeFilter
  } ${
    subredditId ? "&& subreddit._ref == $subredditId" : ""
  }] {
    _id,
    title,
    "slug": slug.current,
    body,
    publishedAt,
    "author": author->,
    "subreddit": subreddit->,
    image,
    isDeleted,
    "popularity": coalesce(
      count(*[_type == "vote" && voteType == "upvote" && post._ref == ^._id]) - 
      count(*[_type == "vote" && voteType == "downvote" && post._ref == ^._id]),
      0
    )
  } ${orderByClause(sortOrder)}`);

  const posts = await sanityFetch({
    query: getAllPostsQuery,
    params: subredditId ? { subredditId } : undefined,
  });
  return posts.data;
}

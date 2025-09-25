import { defineQuery } from "groq";
import { currentUser } from "@clerk/nextjs/server";
import { addUser } from "./addUser";
import { adminClient } from "../adminClient";

interface UserResult {
  _id: string;
  username: string;
  imageUrl: string;
  email: string;
}

const generateUsername = (user: Awaited<ReturnType<typeof currentUser>>) => {
  const randomNum = Math.floor(1000 + Math.random() * 9000);

  const candidates = [
    user?.username,
    user?.fullName,
    [user?.firstName, user?.lastName].filter(Boolean).join(" "),
    user?.primaryEmailAddress?.emailAddress?.split("@")[0],
    user?.emailAddresses?.[0]?.emailAddress?.split("@")[0],
  ].filter((value): value is string => Boolean(value && value.trim()))

  const base = candidates[0]?.trim() || `user-${user?.id?.slice(-6) ?? "guest"}`;

  const normalized = base
    .toLowerCase()
    .replace(/[^a-z0-9\s]/g, " ")
    .trim()
    .replace(/\s+(.)/g, (_, char) => char.toUpperCase())
    .replace(/\s+/g, "");

  const safeBase = normalized || `user-${user?.id?.slice(-6) ?? "guest"}`;

  return `${safeBase}${randomNum}`;
};

export async function getUser(): Promise<UserResult | { error: string }> {
  try {
    console.log("Getting current user from Clerk");
    const loggedInUser = await currentUser();

    if (!loggedInUser) {
      console.log("No user logged in");
      return { error: "User not found" };
    }

    console.log(`Found Clerk user: ${loggedInUser.id}`);

    // Check if user exists in the database first
    const getExistingUserQuery = defineQuery(
      `*[_type == "user" && _id == $id][0]`
    );

    console.log("Checking if user exists in Sanity database");
    const existingUser = await adminClient.fetch(getExistingUserQuery, {
      id: loggedInUser.id,
    });

    // If user exists, return the user data
    if (existingUser?._id) {
      console.log(`User found in database with ID: ${existingUser._id}`);
      const user = {
        _id: existingUser._id,
        username: existingUser.username!,
        imageUrl: existingUser.imageUrl!,
        email: existingUser.email!,
      };

      return user;
    }

    console.log("User not found in database, creating new user");
    // If user doesn't exist, create a new user
    const newUser = await addUser({
      id: loggedInUser.id,
      username: generateUsername(loggedInUser),
      email:
        loggedInUser.primaryEmailAddress?.emailAddress ||
        loggedInUser.emailAddresses?.[0]?.emailAddress ||
        "",
      imageUrl: loggedInUser.imageUrl,
    });

    console.log(`New user created with ID: ${newUser._id}`);
    const user = {
      _id: newUser._id,
      username: newUser.username!,
      imageUrl: newUser.imageUrl,
      email: newUser.email,
    };

    return user;
  } catch (error) {
    console.error("Error getting user:", error);
    return { error: "Failed to get user" };
  }
}

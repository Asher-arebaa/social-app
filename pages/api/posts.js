import { connectDB } from "../../lib/db";
import Post from "../../models/Post";

// 🎲 Random users
const users = [
  {
    username: "Elon Musk",
    handle: "@elonmusk",
    avatar: "https://i.pravatar.cc/150?img=1",
  },
  {
    username: "Ada Dev",
    handle: "@adacodes",
    avatar: "https://i.pravatar.cc/150?img=5",
  },
  {
    username: "NextJS Fan",
    handle: "@nextlover",
    avatar: "https://i.pravatar.cc/150?img=8",
  },
  {
    username: "Code Ninja",
    handle: "@devninja",
    avatar: "https://i.pravatar.cc/150?img=12",
  },
];

function getRandomUser() {
  return users[Math.floor(Math.random() * users.length)];
}

export default async function handler(req, res) {
  await connectDB();

  // ✅ GET POSTS
  if (req.method === "GET") {
    let posts = await Post.find().sort({ createdAt: -1 });

    // 🌱 Seed posts if empty
    if (posts.length === 0) {
      const sampleContent = [
        "Just shipped a new feature 🚀",
        "Debugging all night 😭",
        "Next.js is actually amazing",
        "Anyone else tired today?",
        "Building something cool 👀",
      ];

      const seededPosts = sampleContent.map((text) => {
        const user = getRandomUser();
        return {
          content: text,
          username: user.username,
          handle: user.handle,
          avatar: user.avatar,
        };
      });

      await Post.insertMany(seededPosts);
      posts = await Post.find().sort({ createdAt: -1 });
    }

    return res.status(200).json(posts);
  }

  // ✅ CREATE POST
  if (req.method === "POST") {
    const { content } = req.body;

    const randomUser = getRandomUser();

    const newPost = await Post.create({
      content,
      username: randomUser.username,
      handle: randomUser.handle,
      avatar: randomUser.avatar,
    });

    return res.status(201).json(newPost);
  }

  // LIKE POST
if (req.method === "PUT") {
  const { postId, username } = req.body;

  const post = await Post.findById(postId);

  if (!post.likes.includes(username)) {
    post.likes.push(username);
  } else {
    post.likes = post.likes.filter((u) => u !== username);
  }

  await post.save();

  return res.status(200).json(post);
}
// ADD COMMENT
if (req.method === "PATCH") {
  const { postId, username, text } = req.body;

  const post = await Post.findById(postId);

  post.comments.push({ username, text });

  await post.save();

  return res.status(200).json(post);
}

  // ❌ METHOD NOT ALLOWED
  return res.status(405).json({ message: "Method not allowed" });
}
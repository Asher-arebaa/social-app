"use client";
import { useState, useEffect } from "react";

export default function Home() {
  const [content, setContent] = useState("");
  const [posts, setPosts] = useState([]);

  // Fetch posts
  useEffect(() => {
    fetch("/api/post")
      .then(res => res.json())
      .then(data => setPosts(data));
  }, []);

  // Create post
  const createPost = async () => {
  if (!content.trim()) return;

  const res = await fetch("/api/posts", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ content }),
  });

  const newPost = await res.json(); // ✅ NOW VALID

  console.log("NEW POST:", newPost);

  setPosts(prev => [newPost, ...prev]); // ✅ also fixed
  setContent("");
};



  // Interaction handlers
  const handleAction = (id, type) => {
    setPosts(posts.map(post => {
      if (post._id === id) {
        return {
          ...post,
          likes: post.likes + (type === "like" ? 1 : 0),
          reposts: post.reposts + (type === "repost" ? 1 : 0),
          dislikes: post.dislikes + (type === "dislike" ? 1 : 0),
        };
      }
      return post;
    }));
  };

  return (
    <main style={styles.container}>
      <h1 style={styles.title}>🌐 Social App</h1>

      {/* Create Post */}
      <div style={styles.card}>
        <input
          value={content}
          onChange={(e) => setContent(e.target.value)}
          placeholder="What's on your mind?"
          style={styles.input}
        />
        <button onClick={createPost} style={styles.postBtn}>
          Post
        </button>
      </div>

      {/* Feed */}
      {posts.map((post) => (
        <div key={post._id} style={styles.post}>
          <p>{post.content}</p>

          <div style={styles.actions}>
            <button
              onClick={() => handleAction(post._id, "like")}
              style={styles.like}
            >
              ❤️ {post.likes || 0}
            </button>

            <button
              onClick={() => handleAction(post._id, "repost")}
              style={styles.repost}
            >
              🔁 {post.reposts || 0}
            </button>

            <button
              onClick={() => handleAction(post._id, "dislike")}
              style={styles.dislike}
            >
              👎 {post.dislikes || 0}
            </button>
          </div>
        </div>
      ))}
    </main>
  );
}

const styles = {
  container: {
    background: "linear-gradient(135deg, #667eea, #764ba2)",
    minHeight: "100vh",
    padding: "20px",
    color: "white",
  },
  title: {
  textAlign: "center",
  marginBottom: "20px",
  fontSize: "52px",
  fontWeight: "bold",
  letterSpacing: "2px",
  textShadow: "0px 4px 10px rgba(0,0,0,0.3)",
},
  card: {
    background: "white",
    padding: "15px",
    borderRadius: "10px",
    marginBottom: "20px",
    color: "black",
    display: "flex",
    gap: "10px",
  },
  input: {
    flex: 1,
    padding: "10px",
    borderRadius: "6px",
    border: "1px solid #ccc",
  },
  postBtn: {
    background: "#667eea",
    color: "white",
    border: "none",
    padding: "10px 15px",
    borderRadius: "6px",
    cursor: "pointer",
  },
  post: {
    background: "white",
    color: "black",
    padding: "15px",
    borderRadius: "10px",
    marginBottom: "15px",
  },
  actions: {
    display: "flex",
    gap: "10px",
    marginTop: "10px",
  },
  like: {
    background: "#ff4d6d",
    color: "white",
    border: "none",
    padding: "5px 10px",
    borderRadius: "6px",
    cursor: "pointer",
  },
  repost: {
    background: "#2ecc71",
    color: "white",
    border: "none",
    padding: "5px 10px",
    borderRadius: "6px",
    cursor: "pointer",
  },
  dislike: {
    background: "#555",
    color: "white",
    border: "none",
    padding: "5px 10px",
    borderRadius: "6px",
    cursor: "pointer",
  },
};
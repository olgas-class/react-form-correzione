import { useState } from "react";
import "./App.css";
import Card from "./components/Card";

const blogPosts = [
  {
    id: 13,
    title: "Post 1",
  },
  {
    id: 14,
    title: "Post 2",
  },
  {
    id: 15,
    title: "Post 3",
  },
];

function App() {
  const [newPost, setNewPost] = useState("");
  const [posts, setPosts] = useState(blogPosts);

  function creaNuovoPost(event) {
    event.preventDefault();
    const nuovoPost = {
      id: posts.length > 0 ? posts[posts.length - 1].id + 1 : 1,
      title: newPost,
    };
    setPosts((current) => [...current, nuovoPost]);
    setNewPost("");
  }

  function cancellaPost(id) {
    setPosts((current) => current.filter((post) => post.id !== id));
  }

  return (
    <div className="container py-5">
      <h2>Tutti i post del blog</h2>
      {posts.length === 0 ? (
        <p>Nessun post da leggere</p>
      ) : (
        <div className="row row-cols-1 row-cols-md-2 row-cols-lg-3 g-3">
          {posts.map((post) => (
            <div className="col" key={post.id}>
              <Card title={post.title} cancella={() => cancellaPost(post.id)} />
            </div>
          ))}
        </div>
      )}

      <section>
        <h2 className="mt-4">Aggiungi un nuovo post</h2>
        <form onSubmit={creaNuovoPost} action="">
          <label className="form-label" htmlFor="">
            Titolo
          </label>
          <input
            value={newPost}
            onChange={(event) => setNewPost(event.target.value)}
            className="form-control"
            type="text"
          />

          <button type="submit" className="btn btn-primary mt-3">
            Aggiungi
          </button>
        </form>
      </section>
    </div>
  );
}

export default App;

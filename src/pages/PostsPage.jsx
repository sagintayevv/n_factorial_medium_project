import Header from '../components/Header/header'
import ArticleContent from '../components/Post/Article/ArticleContent/articleContent';
import posts from "../data/posts";

function PostsPage() {
  return (
    <div className="App">
      <main className="container">
        <Header/>
        <h1>Hello, world!</h1>
        <div id="posts">
            {posts.map(post => (<ArticleContent key={post.id} post={post}/>))}
        </div>   
      </main>
    </div>
  );
}

export default PostsPage;
import { useParams } from "react-router-dom";
import Header from '../components/Header/header'
import ArticleHeader from "../components/Post/Article/ArticleHeader/articleHeader";
import ArticleFooter from "../components/Post/Article/ArticleFooter/articleFooter";
import posts from "../data/posts";
import logo from "../assets/Logo.svg"

function PostPage() {
    const { id } = useParams();
    const post = posts.find(p => p.id === Number(id));

    if (!post) return <p>Пост не найден</p>;
    return (
        <div className="App">
        <main className="container">
            <Header/>
            <a href="/"><img src={logo} alt=""/></a>
            <div id="posts">
                    <article className="post1" >
                        <div className="content">
                            <>
                            <ArticleHeader post={post}/>
                            <h2>{post.title}</h2>
                            <p id="desc">{post.description}</p>
                            <img className="preview1" src={post.cover_image} alt=""></img>
                            <ArticleFooter/>
                            </>  
                        </div>
                    </article>
                
            </div>   
        </main>
        </div>
    );
}

export default PostPage;


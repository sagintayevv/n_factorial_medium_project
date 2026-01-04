import ArticleHeader from "../ArticleHeader/articleHeader";
import ArticleFooter from "../ArticleFooter/articleFooter";
import {useNavigate} from "react-router-dom";
import posts from "../../../../data/posts";


const ArticleContent = ({post}) => {

   const navigate = useNavigate();
    return ( 
        <>
            <article className="post" onClick={() => navigate(`/post/${post.id}`)}>
                <div className="content">
                    {posts.map(item =>(<ArticleHeader key={item.id} post={item}/>) )}
                    <h2>{post.title}</h2>
                    <p id="desc">{post.description}</p>
                    <ArticleFooter/>
                </div>
                    <img className="preview" src={post.cover_image} alt=""></img>
            </article>
        </>
    )
}

export default ArticleContent;


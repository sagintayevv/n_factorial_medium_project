import likeIcon from "../../../../assets/like.svg";
import commentIcon from "../../../../assets/comment.svg";

const ArticleFooter = () => {
    return (
        <>
            <div className="tags">
                <div className="info">
                    <span className="tag">Java Script</span>
                    <span className="time">15 min read</span>
                </div>
                <div className="actions">
                    <div className="tab">
                        <img src={likeIcon} alt="" /> 5
                        <img src={commentIcon} alt="" /> 10
                    </div>
                </div>
            </div>
        </>
    )
}

export default ArticleFooter
import logo from "../../../../assets/Img.svg";

const ArticleHeader = ({post}) => {

    const date = new Date(post.published_at);

    const formattedDate = date.toLocaleDateString("ru-RU", {
        day: "numeric",
        month: "long",
        year: "numeric",
    });

    
    return (
        <>
            <div className="meta">
                <div className="user_info">
                    <img src={logo} alt="" />
                    <span className="name">{post.user.name}</span>
                    <span className="time">{formattedDate}</span>
                </div>
            </div>
        </>
    )
}

export default ArticleHeader;
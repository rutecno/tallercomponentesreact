import { useState } from 'react';

export default function Post({ post }) {
  const [likes, setLikes] = useState(0);

  const handleLike = () => {
    setLikes(likes + 1);
  };

  const handleComment = () => {
    console.log('Comment on post by', post.author);
  };

  return (
    <div className="w3-container w3-card w3-white w3-round w3-margin">
      <br />
      <img
        src={post.avatar}
        alt="Avatar"
        className="w3-left w3-circle w3-margin-right"
        style={{ width: '60px' }}
      />
      <span className="w3-right w3-opacity">{post.time}</span>
      <h4>{post.author}</h4>
      <br />
      <hr className="w3-clear" />
      <p>{post.content}</p>

      {post.images && post.images.length > 0 && (
        <div className="w3-row-padding" style={{ margin: '0 -16px' }}>
          {post.images.map((image, index) => (
            <div key={index} className="w3-half">
              <img src={image} style={{ width: '100%' }} alt="Post" className="w3-margin-bottom" />
            </div>
          ))}
        </div>
      )}

      <button
        type="button"
        className="w3-button w3-theme-d1 w3-margin-bottom"
        onClick={handleLike}
      >
        <i className="fa fa-thumbs-up"></i> Like ({likes})
      </button>
      <button
        type="button"
        className="w3-button w3-theme-d2 w3-margin-bottom"
        onClick={handleComment}
      >
        <i className="fa fa-comment"></i> Comment
      </button>
    </div>
  );
}

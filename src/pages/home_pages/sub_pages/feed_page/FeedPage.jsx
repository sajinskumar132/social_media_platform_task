// import React, { useEffect, useState } from "react";
// import {
//   FaUserCircle,
//   FaRegCommentDots,
//   FaEdit,
//   FaThumbsUp,
// } from "react-icons/fa";
// import { MdDelete } from "react-icons/md";
// import CustomModal from "../../../../custom_components/custom_modal/CustomModal";
// import FeedForm from "./sub_pages/feed_form/FeedForm";
// import {
//   createNewFeed,
//   feedLike,
//   getFeeds,
//   getComments,
//   addComment,
// } from "../../../../apis/feedApis";

// import "./FeedPage.css";

// function FeedPage() {
//   const [isOpen, setIsOpen] = useState(false);
//   const [posts, setPosts] = useState([]);
//   const [commentOpenFor, setCommentOpenFor] = useState(null);
//   const [comments, setComments] = useState({});
//   const [newComment, setNewComment] = useState("");

//   useEffect(() => {
//     getFeedsWithPagination();
//   }, []);

//   const getFeedsWithPagination = () => {
//     getFeeds()
//       .then((response) => {
//         setPosts(response.data || []);
//         setIsOpen(false);
//       })
//       .catch(console.error);
//   };

//   const handleFormSubmit = (formData) => {
//     createNewFeed(formData)
//       .then(() => {
//         setIsOpen(false);
//         getFeedsWithPagination();
//       })
//       .catch(console.error);
//   };

//   const getFeedsLike = (post_id) => {
//     feedLike({ post_id })
//       .then(() => {
//         getFeedsWithPagination();
//       })
//       .catch(console.error);
//   };

//   const toggleComments = (postId) => {
//     if (commentOpenFor === postId) {
//       setCommentOpenFor(null);
//     } else {
//       setCommentOpenFor(postId);
//       fetchComments(postId);
//     }
//   };

//   const fetchComments = (postId) => {
//     getComments({ post_id: postId })
//       .then((res) => {
//         setComments(res.data);
//       })
//       .catch(console.error);
//   };

//   const handleAddComment = (postId) => {
//     if (!newComment.trim()) return;
//     addComment({ post_id: postId, comment: newComment })
//       .then(() => {
//         setNewComment("");
//         fetchComments(postId);
//       })
//       .catch(console.error);
//   };

//   return (
//     <div className="feed-page">
//       <div className="feed-page-post-container" onClick={() => setIsOpen(true)}>
//         <FaUserCircle size={35} className="feed-page-user-icon" />
//         <div className="feed-page-fake-input">Start a post...</div>
//       </div>

//       <div className="feed-page-feed-list">
//         {posts.length > 0 ? (
//           posts.map((feed) => (
//             <div key={feed.upp_id} className="feed-page-feed-card">
//               <div className="feed-page-feed-header">
//                 <FaUserCircle size={40} />
//                 <div className="feed-page-feed-userinfo">
//                   <strong>{feed.upd_name || "Unknown User"}</strong>
//                   <p className="feed-page-feed-date">
//                     {new Date(feed.upp_created_date).toLocaleString()}
//                   </p>
//                 </div>
//               </div>

//               <div
//                 className="feed-page-feed-content"
//                 dangerouslySetInnerHTML={{ __html: feed.upp_description }}
//               />

//               {feed.upp_attachment && (
//                 <div className="feed-page-feed-image">
//                   <img
//                     src={`http://localhost:5000/${feed.upp_attachment.replace(
//                       /\\/g,
//                       "/"
//                     )}`}
//                     alt="Post"
//                     className="feed-page-image"
//                   />
//                 </div>
//               )}

//               <div className="feed-page-feed-footer">
//                 <button
//                   className="feed-page-footer-btn"
//                   onClick={() => getFeedsLike(feed.upp_id)}
//                 >
//                   <FaThumbsUp /> {feed.user_liked ? "UnLike" : "Like"} (
//                   {feed.like_count})
//                 </button>

//                 <button
//                   className="feed-page-footer-btn"
//                   onClick={() => toggleComments(feed.upp_id)}
//                 >
//                   <FaRegCommentDots /> Comment ({feed.comment_count})
//                 </button>

//                 {feed.is_created_current_user === 1 && (
//                   <>
//                     <button className="feed-page-footer-btn">
//                       <FaEdit /> Edit
//                     </button>
//                     <button className="feed-page-footer-btn">
//                       <MdDelete /> Delete
//                     </button>
//                   </>
//                 )}
//               </div>

//               {commentOpenFor === feed.upp_id && (
//                 <div className="feed-page-comment-section">
//                   {comments && comments.length > 0 ? (
//                     comments.map((comment) => (
//                       <div
//                         key={comment.comment_id}
//                         className="feed-page-comment-item"
//                       >
//                         <FaUserCircle
//                           size={25}
//                           className="feed-page-comment-user-icon"
//                         />
//                         <div>
//                           <strong>{comment.upd_name}</strong>
//                           <p className="feed-page-comment-text">
//                             {comment.upc_comment}
//                           </p>
//                           <small className="feed-page-comment-date">
//                             {new Date(comment.upc_created_at).toLocaleString()}
//                           </small>
//                         </div>
//                       </div>
//                     ))
//                   ) : (
//                     <p className="feed-page-no-comments">No comments yet</p>
//                   )}

//                   <div className="feed-page-add-comment-container">
//                     <input
//                       type="text"
//                       placeholder="Write a comment..."
//                       value={newComment}
//                       onChange={(e) => setNewComment(e.target.value)}
//                       className="feed-page-comment-input"
//                       onKeyDown={(e) => {
//                         if (e.key === "Enter") {
//                           handleAddComment(feed.upp_id);
//                         }
//                       }}
//                     />
//                     <button
//                       className="feed-page-add-comment-btn"
//                       onClick={() => handleAddComment(feed.upp_id)}
//                     >
//                       Post
//                     </button>
//                   </div>
//                 </div>
//               )}
//             </div>
//           ))
//         ) : (
//           <p className="feed-page-no-posts">No posts yet</p>
//         )}
//       </div>

//       {isOpen && (
//         <CustomModal
//           isOpen={isOpen}
//           onClose={() => setIsOpen(false)}
//           title="Add Feed"
//           width="600px"
//         >
//           <FeedForm onSubmit={handleFormSubmit} />
//         </CustomModal>
//       )}
//     </div>
//   );
// }

// export default FeedPage;

import React, { useEffect, useState } from "react";
import CustomModal from "../../../../custom_components/custom_modal/CustomModal";
import FeedForm from "./sub_pages/feed_form/FeedForm";
import {
  createNewFeed,
  feedLike,
  getFeeds,
  getComments,
  addComment,
  deleteComment,
  deleteFeed,
  updateFeed,
} from "../../../../apis/feedApis";
import { FaUserCircle } from "react-icons/fa";
import "./FeedPage.css";
import CustomFeedCard from "../../../../custom_components/custom_feed_card/CustomFeedCard";
import { apiResponseHandler } from "../../../../helpers/ApiResponseHandlerHelper";

function FeedPage() {
  const [isOpen, setIsOpen] = useState(false);
  const [posts, setPosts] = useState([]);
  const [commentOpenFor, setCommentOpenFor] = useState(null);
  const [comments, setComments] = useState([]);
  const [newComment, setNewComment] = useState("");
  const [isEdit, setIsEdit] = useState(null);
  useEffect(() => {
    getFeedsWithPagination();
  }, []);

  const getFeedsWithPagination = () => {
    getFeeds()
      .then((response) => {
        setPosts(response.data || []);
        setIsOpen(false);
      })
      .catch((error) => {
        apiResponseHandler(error);
      });
  };

  const handleFormSubmit = (formData) => {
    if (isEdit) {
      updateFeed(isEdit, formData)
        .then((response) => {
          setIsOpen(false);
          setIsEdit(null);
          apiResponseHandler(response);
          getFeedsWithPagination();
        })
        .catch((error) => {
          apiResponseHandler(error);
        });
    } else {
      createNewFeed(formData)
        .then((response) => {
          setIsOpen(false);
          apiResponseHandler(response);
          getFeedsWithPagination();
        })
        .catch((error) => {
          apiResponseHandler(error);
        });
    }
  };

  const getFeedsLike = (post_id) => {
    feedLike({ post_id })
      .then(() => {
        getFeedsWithPagination();
      })
      .catch((error) => {
        apiResponseHandler(error);
      });
  };

  const toggleComments = (postId) => {
    if (commentOpenFor === postId) {
      setCommentOpenFor(null);
      setComments([]);
    } else {
      setCommentOpenFor(postId);
      fetchComments(postId);
    }
  };

  const fetchComments = (postId) => {
    getComments({ post_id: postId })
      .then((res) => {
        setComments(res.data);
      })
      .catch((error) => {
        apiResponseHandler(error);
      });
  };

  const handleAddComment = (postId) => {
    if (!newComment.trim()) return;
    addComment({ post_id: postId, comment: newComment })
      .then(() => {
        setNewComment("");
        fetchComments(postId);
        getFeedsWithPagination();
      })
      .catch((error) => {
        apiResponseHandler(error);
      });
  };

  const handleEdit = (postId) => {
    console.log(postId);
    setIsEdit(postId);
    setIsOpen(true);

    // Implement edit functionality if needed
  };

  const handleDelete = (postId) => {
    deleteFeed(postId)
      .then((response) => {
        apiResponseHandler(response);
        getFeedsWithPagination();
      })
      .catch((error) => {
        apiResponseHandler(error);
      });
  };

  const onDeleteComment = (comment_id) => {
    deleteComment(comment_id)
      .then((response) => {
        apiResponseHandler(response);
        fetchComments(commentOpenFor);
      })
      .catch((error) => {
        apiResponseHandler(error);
      });
  };
  return (
    <div className="feed-page">
      <div
        className="feed-page-post-container"
        onClick={() => {
          setIsEdit(null);
          setIsOpen(true);
        }}
      >
        <FaUserCircle size={35} className="feed-page-user-icon" />
        <div className="feed-page-fake-input">Start a post...</div>
      </div>

      <div className="feed-page-feed-list">
        {posts.length > 0 ? (
          posts.map((feed) => (
            <CustomFeedCard
              key={feed.upp_id}
              feed={feed}
              onLike={getFeedsLike}
              onToggleComments={toggleComments}
              commentOpenFor={commentOpenFor}
              comments={commentOpenFor == feed.upp_id ? comments : []}
              newComment={newComment}
              setNewComment={setNewComment}
              onAddComment={handleAddComment}
              onEdit={handleEdit}
              onDelete={handleDelete}
              onDeleteComment={onDeleteComment}
            />
          ))
        ) : (
          <p className="feed-page-no-posts">No posts yet</p>
        )}
      </div>

      {isOpen && (
        <CustomModal
          isOpen={isOpen}
          onClose={() => setIsOpen(false)}
          title={isEdit ? "Edit Feed" : "Add Feed"}
          width="600px"
        >
          <FeedForm edit_feed_id={isEdit} onSubmit={handleFormSubmit} />
        </CustomModal>
      )}
    </div>
  );
}

export default FeedPage;

import { FcLike } from "react-icons/fc";
import { useState, useEffect } from "react";
import moment from "moment";
import { VscSaveAs } from "react-icons/vsc";
import { MdCancel } from "react-icons/md";
import { FaRegEdit } from "react-icons/fa";
const Tweet = ({
  handleEditTweet,
  createdAt,
  content,
  likeCount,
  id,
  increaseLikeCount,
  editingTweetId,
  setEditingTweetId,
}) => {
  const [editVal, setEditVal] = useState(content);
  const isEditMode = editingTweetId === id;
  const displayDate = moment(createdAt).fromNow();
  
  // Update editVal when content changes
  useEffect(() => {
    setEditVal(content);
  }, [content]);
  
  const handleEditClick = () => {
    if (isEditMode) {
      if (editVal.trim()) {
        handleEditTweet(id, editVal);
      } else {
        // Don't save empty content
        setEditVal(content);
        setEditingTweetId(null);
      }
    } else {
      setEditingTweetId(id);
    }
  };
  const handleCancel = () => {
    setEditVal(content);
    setEditingTweetId(null);
  };
  const handleLike = () => {
    if (!isEditMode) {
      increaseLikeCount(id);
    }
  };
  return (
    <>
      <div className="tweet-wrapper">
        <div className="tweetBox">
          <div className="tweet-content">
            {isEditMode ? (
              <input
                className="edit-inputbox"
                type="text"
                value={editVal}
                onChange={(e) => setEditVal(e.target.value)}
              />
            ) : (
              content
            )}
          </div>
          <div
            className="likes"
            onClick={handleLike}
            style={{ cursor: "pointer" }}
          >
            <FcLike /> {likeCount}
          </div>
        </div>
        <div className="editAndDateBox">
          <div className="editBox">
            {isEditMode ? (
              <>
                <MdCancel
                  onClick={handleCancel}
                  style={{ cursor: "pointer" }}
                />
                <VscSaveAs
                  onClick={handleEditClick}
                  style={{ cursor: "pointer" }}
                />
              </>
            ) : (
              <FaRegEdit
                onClick={handleEditClick}
                style={{ cursor: "pointer" }}
              />
            )}
          </div>
          <div className="tweet-date">{displayDate}</div>
        </div>
      </div>
    </>
  );
};
export default Tweet;

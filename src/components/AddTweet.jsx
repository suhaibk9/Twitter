import { useState } from "react";
import ShortUniqueId from "short-unique-id";
import random from "random";

const AddTweet = ({ insertNewTweet, isEditMode }) => {
  const [text, setText] = useState("");
  const uid = new ShortUniqueId({ length: 10 });
  const handleAddNewTweet = () => {
    if (text.trim()) {
      const newTweet = {
        id: uid.rnd(),
        content: text,
        likeCount: random.int(0, 50),
        createdAt: new Date(),
      };
      setText("");
      insertNewTweet?.(newTweet);
    }
  };
  const handleKeyDown = (e) => {
    if (e.key === "Enter" && text.trim()) {
      handleAddNewTweet();
    }
  };
  return (
    <div
      style={{ marginTop: "10px", textAlign: "center", marginBottom: "20px" }}
    >
      <input
        value={text}
        onKeyDown={handleKeyDown}
        onChange={(e) => setText(e.target.value)}
        className="add-tweet-input"
        type="text"
        placeholder="What's happening?"
        disabled={isEditMode}
      />
      <button
        disabled={isEditMode}
        onClick={handleAddNewTweet}
        className="add-tweet-button"
      >
        Tweet
      </button>
    </div>
  );
};
export default AddTweet;

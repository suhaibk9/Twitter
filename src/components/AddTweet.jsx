import { useState } from "react";
import ShortUniqueId from "short-unique-id";
import random from "random";

const AddTweet = ({ insertNewTweet ,isEditMode}) => {
  const [text, setText] = useState("");
  const uid = new ShortUniqueId({ length: 10 });
  const handleAddNewTweet = () => {
    const newTweet = {
      id: uid.rnd(),
      content: text,
      likeCount: random.int(0, 50),
    };
    setText("");
    insertNewTweet?.(newTweet);
  };
  return (
    <div style={{ marginTop:"10px", textAlign: 'center', marginBottom: '20px' }}>
      <input
        value={text}
        onChange={(e) => setText(e.target.value)}
        className="add-tweet-input"
        type="text"
        placeholder="What's happening?"
      />
      <button disabled={isEditMode}onClick={handleAddNewTweet} className="add-tweet-button">
        Tweet
      </button>
    </div>
  );
};
export default AddTweet;

import { useEffect, useState } from "react";
import { DummyTweets } from "../assets/DummyTweets";
import AddTweet from "./AddTweet";
import TweetList from "./TweetList";
import { useCallback } from "react";
const Twitter = () => {
  const [editingTweetId, setEditingTweetId] = useState(null);
  const [tweetList, setTweetList] = useState(
    DummyTweets.sort((a, b) => b.createdAt - a.createdAt)
  );
  const insertNewTweet = (newTweet) => setTweetList([newTweet, ...tweetList]);

  const increaseLikeCount = useCallback((id) => {
    setTweetList((prevList) =>
      prevList.map((tweet) =>
        tweet.id === id ? { ...tweet, likeCount: tweet.likeCount + 1 } : tweet
      )
    );
  }, []);
  const handleEditTweet = useCallback((id, newContent) => {
    setTweetList((prev) =>
      prev
        .map((entry) => {
          if (entry.id === id) {
            return { ...entry, content: newContent, createdAt: new Date() };
          }
          return entry;
        })
        .sort((a, b) => b.createdAt - a.createdAt)
    );
    setEditingTweetId(null);
  }, []);
  return (
    <>
      <AddTweet insertNewTweet={insertNewTweet} isEditMode={editingTweetId !== null} />
      <TweetList
        editingTweetId={editingTweetId}
        setEditingTweetId={setEditingTweetId}
        handleEditTweet={handleEditTweet}
        tweetList={tweetList}
        increaseLikeCount={increaseLikeCount}
      />
    </>
  );
};
export default Twitter;

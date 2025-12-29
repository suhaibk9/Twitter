import { useState } from "react";
import { DummyTweets } from "../assets/DummyTweets";
import AddTweet from "./AddTweet";
import TweetList from "./TweetList";
import { useCallback } from "react";
const loadData = () => {
  const getFromLocal = localStorage.getItem("tweets");
  if (getFromLocal) {
    const localTweets = JSON.parse(getFromLocal).map(tweet => ({
      ...tweet,
      createdAt: new Date(tweet.createdAt) // Convert string back to Date
    }));
    return [...localTweets, ...DummyTweets].sort(
      (a, b) => b.createdAt - a.createdAt
    );
  }
  return DummyTweets.sort((a, b) => b.createdAt - a.createdAt);
};
const Twitter = () => {
  const [editingTweetId, setEditingTweetId] = useState(null);
  const [tweetList, setTweetList] = useState(loadData());
  const insertNewTweet = (newTweet) => {
    const getFromLocal = localStorage.getItem("tweets");
    if (!getFromLocal) {
      localStorage.setItem("tweets", JSON.stringify([newTweet]));
    } else {
      let tweetsfromlocal = JSON.parse(getFromLocal);
      let localtweets = [...tweetsfromlocal, newTweet];
      localStorage.setItem("tweets", JSON.stringify(localtweets));
    }
    setTweetList((prev) => [newTweet, ...prev].sort((a, b) => b.createdAt - a.createdAt));
  };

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
    
    // Update localStorage if this tweet is from local storage
    const getFromLocal = localStorage.getItem("tweets");
    if (getFromLocal) {
      const localTweets = JSON.parse(getFromLocal);
      const updatedLocalTweets = localTweets.map((tweet) =>
        tweet.id === id ? { ...tweet, content: newContent, createdAt: new Date() } : tweet
      );
      localStorage.setItem("tweets", JSON.stringify(updatedLocalTweets));
    }
    
    setEditingTweetId(null);
  }, []);
  return (
    <>
      <AddTweet
        insertNewTweet={insertNewTweet}
        isEditMode={editingTweetId !== null}
      />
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

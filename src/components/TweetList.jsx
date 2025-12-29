import Tweet from "./Tweet";

const TweetList = ({
  handleEditTweet,
  tweetList,
  increaseLikeCount,
  editingTweetId,
  setEditingTweetId,
}) => {
  return (
    <>
      <ul className="tweet-list">
        {tweetList.map((tweet) => (
          <li key={tweet.id}>
            <Tweet
              editingTweetId={editingTweetId}
              setEditingTweetId={setEditingTweetId}
              handleEditTweet={handleEditTweet}
              createdAt={tweet.createdAt}
              likeCount={tweet.likeCount}
              content={tweet.content}
              increaseLikeCount={increaseLikeCount}
              id={tweet.id}
            />
          </li>
        ))}
      </ul>
    </>
  );
};
export default TweetList;

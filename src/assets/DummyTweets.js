import ShortUniqueId from "short-unique-id";
const uid = new ShortUniqueId({ length: 10 });
const getRandomPastDate = () => {
  const now = new Date();
  const daysAgo = Math.floor(Math.random() * 90); // 0 to 90 days
  const hoursAgo = Math.floor(Math.random() * 24); // 0 to 23 hours
  const minutesAgo = Math.floor(Math.random() * 60); // 0 to 59 minutes

  // Create a new date instance so we don't mutate 'now'
  const date = new Date(now);
  date.setDate(date.getDate() - daysAgo);
  date.setHours(date.getHours() - hoursAgo);
  date.setMinutes(date.getMinutes() - minutesAgo);

  return date;
};
export const DummyTweets= [
  {
    id: uid.rnd(),
    content: "Typed a bug. Accidentally summoned three more bugs.",
    likeCount: 21,
    createdAt: getRandomPastDate(),
  },
  {
    id: uid.rnd(),
    content: "Water tasted incredible today. Peak hydration arc.",
    likeCount: 14,
    createdAt: getRandomPastDate(),
  },
  {
    id: uid.rnd(),
    content:
      "Updated my to-do list. Added 'update my to-do list'. Checked it off.",
    likeCount: 32,
    createdAt: getRandomPastDate(),
  },
  {
    id: uid.rnd(),
    content: "Clouds looked suspiciously like dragons. Taking it personally.",
    likeCount: 7,
    createdAt: getRandomPastDate(),
  },
  {
    id: uid.rnd(),
    content: "Push-ups today. Pushed the floor. Floor didn't move.",
    likeCount: 17,
    createdAt: getRandomPastDate(),
  },
  {
    id: uid.rnd(),
    content: "Refactored code. Future me will still be confused.",
    likeCount: 26,
    createdAt: getRandomPastDate(),
  },
  {
    id: uid.rnd(),
    content: "Plants are thriving. I'm doing something right.",
    likeCount: 18,
    createdAt: getRandomPastDate(),
  },
  {
    id: uid.rnd(),
    content: "Microwaved coffee again. This is my villain origin story.",
    likeCount: 29,
    createdAt: getRandomPastDate(),
  },
  {
    id: uid.rnd(),
    content: "Started journaling. Turns out my brain is loud.",
    likeCount: 15,
    createdAt: getRandomPastDate(),
  },
  {
    id: uid.rnd(),
    content: "Walked without headphones. Accidentally heard my thoughts.",
    likeCount: 22,
    createdAt: getRandomPastDate(),
  },
  {
    id: uid.rnd(),
    content: "Dark mode is not a preference. It's a lifestyle.",
    likeCount: 35,
    createdAt: getRandomPastDate(),
  },
  {
    id: uid.rnd(),
    content: "Read three pages. Needed a nap. Heroic effort.",
    likeCount: 11,
    createdAt: getRandomPastDate(),
  },
  {
    id: uid.rnd(),
    content: "Cooking by vibes again. Will report back if edible.",
    likeCount: 19,
    createdAt: getRandomPastDate(),
  },
  {
    id: uid.rnd(),
    content: "Tried 'just checking something quickly'. Lost 2 hours.",
    likeCount: 28,
    createdAt: getRandomPastDate(),
  },
  {
    id: uid.rnd(),
    content: "Commit message: 'it works now'. No further questions.",
    likeCount: 33,
    createdAt: getRandomPastDate(),
  },
  {
    id: uid.rnd(),
    content: "Rain on the window makes everything feel like a movie.",
    likeCount: 24,
    createdAt: getRandomPastDate(),
  },
  {
    id: uid.rnd(),
    content: "Set boundaries. My calendar didn't listen.",
    likeCount: 13,
    createdAt: getRandomPastDate(),
  },
  {
    id: uid.rnd(),
    content: "Coffee tasted like possibility. And anxiety.",
    likeCount: 27,
    createdAt: getRandomPastDate(),
  },
  {
    id: uid.rnd(),
    content: "Learning something difficult feels like stretching the brain.",
    likeCount: 16,
    createdAt: getRandomPastDate(),
  },
  {
    id: uid.rnd(),
    content: "Deleted the app. Reinstalled it. Character development is slow.",
    likeCount: 21,
    createdAt: getRandomPastDate(),
  },
  {
    id: uid.rnd(),
    content: "Sunset looked fake. Nature flexed again.",
    likeCount: 23,
    createdAt: getRandomPastDate(),
  },
  {
    id: uid.rnd(),
    content: "Found a typo after deploying. Cosmic justice.",
    likeCount: 31,
    createdAt: getRandomPastDate(),
  },
  {
    id: uid.rnd(),
    content: "Made space on my desk. Suddenly, I can think.",
    likeCount: 12,
    createdAt: getRandomPastDate(),
  },
  {
    id: uid.rnd(),
    content: "Watched the ISS pass overhead. Humans built that. Wild.",
    likeCount: 34,
    createdAt: getRandomPastDate(),
  },
  {
    id: uid.rnd(),
    content: "Started a book about time. Lost track of it.",
    likeCount: 20,
    createdAt: getRandomPastDate(),
  },
  {
    id: uid.rnd(),
    content: "Experimented with a new recipe. Achieved 'food-adjacent'.",
    likeCount: 18,
    createdAt: getRandomPastDate(),
  },
  {
    id: uid.rnd(),
    content: "Practiced saying no. Felt like magic.",
    likeCount: 25,
    createdAt: getRandomPastDate(),
  },
  {
    id: uid.rnd(),
    content: "Tiny win today: remembered what I walked into the room for.",
    likeCount: 30,
    createdAt: getRandomPastDate(),
  },
  {
    id: uid.rnd(),
    content: "My cat blinked slowly at me. Trusted.",
    likeCount: 22,
    createdAt: getRandomPastDate(),
  },
  {
    id: uid.rnd(),
    content:
      "Tried to explain the internet to my grandma. Learned things about myself.",
    likeCount: 17,
    createdAt: getRandomPastDate(),
  },
  {
    id: uid.rnd(),
    content: "Wrote code. Documented it. Future historians will thank me.",
    likeCount: 36,
    createdAt: getRandomPastDate(),
  },
  {
    id: uid.rnd(),
    content: "Took a deep breath. Everything felt one notch quieter.",
    likeCount: 19,
    createdAt: getRandomPastDate(),
  },
  {
    id: uid.rnd(),
    content: "Late night thought: every map is a theory about reality.",
    likeCount: 28,
    createdAt: getRandomPastDate(),
  },
  {
    id: uid.rnd(),
    content:
      "Stretching before bed made sleep feel like sinking into warm water.",
    likeCount: 14,
    createdAt: getRandomPastDate(),
  },
  {
    id: uid.rnd(),
    content: "Accidentally learned something by scrolling. Plot twist.",
    likeCount: 21,
    createdAt: getRandomPastDate(),
  },
  {
    id: uid.rnd(),
    content: "Silenced notifications. Heard the birds.",
    likeCount: 26,
    createdAt: getRandomPastDate(),
  },
];


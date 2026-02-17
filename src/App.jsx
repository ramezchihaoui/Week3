/*
Story object structure (Hacker News style):
- objectID: unique id (React key)
- title: story title
- url: link to article
- author: who posted it
- points: popularity score
- num_comments: number of comments

Q1) Which property should be used as React key?
A: objectID because it's unique and stable.

Q2) Why is this structure realistic for an API?
A: APIs usually return arrays of objects with ids + fields. This matches real HN-like data.
*/
const stories = [
  {
    objectID: "1",
    title: "React 19: What’s new",
    url: "https://react.dev",
    author: "ramez",
    points: 120,
    num_comments: 34,
  },
  {
    objectID: "2",
    title: "Vite is fast (and why)",
    url: "https://vitejs.dev",
    author: "tbs_student",
    points: 87,
    num_comments: 19,
  },
];

function App() {
  console.log(stories[0]); // Debug Moment: inspect one story

  return (
    <div>
      {stories.map((story) => (
        <div key={story.objectID}>
          {<><h3>
            <a href={story.url} target="_blank" rel="noreferrer">
              {story.title}
            </a>
          </h3><p>
              By <strong>{story.author}</strong>
            </p><p>
              <span>{story.points} points</span> •{" "}
              <span>{story.num_comments} comments</span>
            </p></>
}
        </div>
      ))}
    </div>
  );
}

/*
Reflection:
1) Why is map() essential for rendering lists in React?
- It transforms an array of data into an array of JSX elements.

2) Why is objectID the correct key?
- Unique + stable across renders; helps React update efficiently.

3) What will change when we replace fake data with the Hacker News API?
- stories will come from fetch() into state (useState/useEffect) instead of a constant array.
*/

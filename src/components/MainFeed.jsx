import StatusInput from './StatusInput';
import Post from './Post';
import '../styles/MainFeed.css';

export default function MainFeed() {
  const posts = [
    {
      id: 1,
      author: 'John Doe',
      avatar: 'https://www.w3schools.com/w3images/avatar2.png',
      time: '1 min',
      content:
        'Lorem ipsum dolor sit amet, consectetur adipisicing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.',
      images: [
        'https://www.w3schools.com/w3images/lights.jpg',
        'https://www.w3schools.com/w3images/nature.jpg',
      ],
    },
    {
      id: 2,
      author: 'Jane Doe',
      avatar: 'https://www.w3schools.com/w3images/avatar5.png',
      time: '16 min',
      content:
        'Lorem ipsum dolor sit amet, consectetur adipisicing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.',
      images: [],
    },
    {
      id: 3,
      author: 'Angie Jane',
      avatar: 'https://www.w3schools.com/w3images/avatar6.png',
      time: '32 min',
      content: 'Have you seen this?',
      images: ['https://www.w3schools.com/w3images/nature.jpg'],
    },
  ];

  return (
    <div className="w3-col m7 main-feed">
      <StatusInput />

      {posts.map((post) => (
        <Post key={post.id} post={post} />
      ))}
    </div>
  );
}

export interface EventItem {
  id: number;
  title: string;
  category: string;
  date: string;
  place: string;
  price: number;
  imageUrl: string;
  description: string;
}

export const EVENTS: EventItem[] = [
  {
    id: 1,
    title: 'TypeScript Workshop',
    category: 'Workshop',
    date: '2027-02-03',
    place: 'Computer Lab 2',
    price: 0,
    imageUrl: 'images/typescript.svg',
    description:
      'A beginner session on types, interfaces and classes. Bring your laptop, we will write a small program together.',
  },
  {
    id: 2,
    title: 'Photography Basics',
    category: 'Workshop',
    date: '2027-02-10',
    place: 'Art Room',
    price: 12.5,
    imageUrl: 'images/photography.svg',
    description:
      'Learn how to use light, framing and focus, then practice outside on campus. A phone camera is enough.',
  },
  {
    id: 3,
    title: 'Careers in Web Development',
    category: 'Talk',
    date: '2027-02-17',
    place: 'Main Auditorium',
    price: 0,
    imageUrl: 'images/careers.svg',
    description:
      'Three former students talk about their first job, their interviews and what they wish they had learned earlier.',
  },
  {
    id: 4,
    title: 'AI in Everyday Life',
    category: 'Talk',
    date: '2027-03-04',
    place: 'Room B12',
    price: 5,
    imageUrl: 'images/ai.svg',
    description:
      'A simple introduction to how AI tools work, where we already use them and what their limits are.',
  },
  {
    id: 5,
    title: 'Campus Football Cup',
    category: 'Sport',
    date: '2027-03-13',
    place: 'University Stadium',
    price: 8,
    imageUrl: 'images/football.svg',
    description:
      'A one-day tournament with teams of seven players. The price covers the jersey and a drink for each player.',
  },
  {
    id: 6,
    title: 'Morning Group Run',
    category: 'Sport',
    date: '2027-03-20',
    place: 'City Park',
    price: 0,
    imageUrl: 'images/run.svg',
    description:
      'An easy 5 km run open to every level. We meet at the main gate at 8 am and finish with breakfast.',
  },
];

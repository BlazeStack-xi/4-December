const chapters = [
  {
    id: 'cover',
    number: 0,
    title: 'Our Little Book',
    subtitle: 'Every little moment, written forever',
    type: 'cover',
  },
  {
    id: 'intro',
    number: 1,
    title: 'A Little Introduction',
    subtitle: 'Some stories are written in books.\nOurs is written in little moments.',
    type: 'page',
  },
  {
    id: 'beginning',
    number: 2,
    title: 'The Beginning of Us',
    subtitle: 'How it all started',
    type: 'page',
  },
  {
    id: 'first-memories',
    number: 3,
    title: 'Little Moments, Big Feelings',
    subtitle: 'Our first memories together',
    type: 'page',
  },
  {
    id: 'favourite-you',
    number: 4,
    title: 'Things I Adore About You',
    subtitle: 'My favourite things about you',
    type: 'page',
  },
  {
    id: 'adventures',
    number: 5,
    title: 'Places, Moments & Memories',
    subtitle: 'Our adventures together',
    type: 'page',
  },
  {
    id: 'chaos',
    number: 6,
    title: 'Our Beautiful Little Chaos',
    subtitle: 'The chaotic side of us',
    type: 'page',
  },
  {
    id: 'timeline',
    number: 7,
    title: 'Our Beautiful Journey',
    subtitle: 'Every date, every smile, every memory',
    type: 'page',
  },
  {
    id: 'letter',
    number: 8,
    title: 'A Little Letter From My Heart',
    subtitle: 'For you, with love',
    type: 'page',
  },
  {
    id: 'photo-wall',
    number: 9,
    title: 'If I Could Keep Every Moment...',
    subtitle: 'Our photo wall',
    type: 'page',
  },
  {
    id: 'finale',
    number: 10,
    title: 'This Is Only The Beginning',
    subtitle: 'One year down, forever to go',
    type: 'page',
  },
];

export const getChapterByIndex = (index) => chapters[index];
export const getTotalPages = () => chapters.length;
export default chapters;

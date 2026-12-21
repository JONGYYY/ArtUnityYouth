export const MLK_CONTEST = {
  title: 'Annual Martin Luther King Jr. Art Contest',
  href: '/events/mlk-art-contest',
  flyer: '/images/events/mlk-2027/flyer.jpg',
  printFlyer: '/images/events/mlk-2027/flyer-print.png',
  email: 'artunityyouth@gmail.com',
};

const entryBody = [
  'Hi ArtUnity Youth!',
  '',
  "Here is my entry for the Martin Luther King Jr. Art Contest. My artwork is attached.",
  '',
  'Student name:',
  'Grade:',
  'School:',
  'Artwork title:',
  'Short description:',
  'Parent/guardian name and contact (email or phone):',
].join('\n');

export const MLK_ENTRY_MAILTO = `mailto:${MLK_CONTEST.email}?subject=${encodeURIComponent(
  'MLK Art Contest Entry',
)}&body=${encodeURIComponent(entryBody)}`;

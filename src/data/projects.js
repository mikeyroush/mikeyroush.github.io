// Descriptions follow each repository's README
const repo = (name) => `https://github.com/mikeyroush/${name}`;

export const mountains = {
  title: 'Mountain paths',
  made: 'C++, 2020',
  text: 'Reads altitude data, draws the terrain, then looks for the easiest way across. Red lines are greedy paths from west to east, green is the shortest one, and blue runs to every edge from a single point.',
  href: repo('mountain-paths'),
};

export const glasses = {
  title: 'Smart glasses',
  made: 'Python on a Raspberry Pi Zero, 2019',
  text: 'Glasses that recognize text in front of you and translate it. The sketch shows where the screen, battery and Pi go.',
  href: repo('smart-glasses'),
};

export const games = [
  { title: 'Hangman', text: 'Made on an iPad in Pythonista.', image: 'hangman.png', alt: 'Hangman on a green screen: the word was grogginess', href: repo('python-hangman') },
  { title: 'Sudoku', text: 'Generates its own boards and can solve them.', image: 'sudoku.png', alt: 'A half-finished sudoku board on blue', href: repo('python-sudoku') },
  { title: 'Tic-tac-toe', text: 'You play against minimax.', image: 'tic-tac-toe.png', alt: 'A tied game of tic-tac-toe on purple', href: repo('python-tic-tac-toe') },
  { title: 'Space Invaders', text: 'Built with Pygame.', image: 'space-invaders.png', alt: 'A rocket facing three flying saucers', href: repo('python-spaceInvaders') },
];

export const shell = {
  title: 'Unix shell',
  made: 'C++, 2020',
  text: 'A small Bash-like shell with file redirection, background jobs and its own prompt.',
  href: repo('unix-shell'),
};

export const playlist = {
  title: 'YouTube to Spotify',
  made: 'Python, 2020',
  text: 'Takes the songs from your liked YouTube videos and puts them in a Spotify playlist.',
  href: repo('python-youtube-spotify'),
};

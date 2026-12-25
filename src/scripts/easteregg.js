// Konami code: hides five coffees, five bourbons and five bicycles around the page
const code = ['ArrowUp', 'ArrowUp', 'ArrowDown', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'ArrowLeft', 'ArrowRight', 'b', 'a'];
const kinds = ['coffee', 'bourbon', 'bicycle'];
const EACH = 5;
let step = 0;
let hunting = false;

document.addEventListener('keydown', ({ key }) => {
  if (key.toLowerCase() === code[step].toLowerCase()) step += 1;
  else step = key === code[0] ? 1 : 0;
  if (step === code.length) {
    step = 0;
    if (!hunting) startHunt();
  }
});

const drink = (kind) => `<span class="drink drink-${kind}" aria-hidden="true"></span>`;

function startHunt() {
  hunting = true;
  const found = { coffee: 0, bourbon: 0, bicycle: 0 };

  const score = document.createElement('div');
  score.className = 'hunt-score';
  score.setAttribute('role', 'status');
  const showScore = () => {
    score.innerHTML = kinds
      .map((kind) => `<span>${drink(kind)}<span class="sr-only">${kind}</span> ${found[kind]} of ${EACH}</span>`)
      .join('');
  };
  showScore();
  document.body.append(score);

  const places = [...document.querySelectorAll('section, footer')];
  kinds.forEach((kind) => {
    for (let i = 0; i < EACH; i += 1) {
      const item = document.createElement('button');
      item.type = 'button';
      item.className = 'hunt-item';
      item.setAttribute('aria-label', `Collect ${kind}`);
      item.style.left = `${Math.random() * 80 + 5}%`;
      item.style.top = `${Math.random() * 80 + 10}%`;
      item.innerHTML = drink(kind);
      item.addEventListener('click', () => {
        item.remove();
        found[kind] += 1;
        showScore();
        if (kinds.every((each) => found[each] === EACH)) finish(score);
      });
      places[Math.floor(Math.random() * places.length)].append(item);
    }
  });
}

function finish(score) {
  const dialog = document.createElement('dialog');
  dialog.className = 'hunt-done';
  dialog.innerHTML = `
    <h2>You found all fifteen</h2>
    <p>Thanks for looking around this carefully.</p>
    <form method="dialog"><button>Close</button></form>`;
  dialog.addEventListener('close', () => {
    dialog.remove();
    score.remove();
    hunting = false;
  });
  document.body.append(dialog);
  dialog.showModal();
}

console.log('Hint: some treasures might turn up with a classic gaming code.');

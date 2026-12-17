(() => {
  const sounds = {};
  const play = (name) => {
    const a = sounds[name] || (sounds[name] = new Audio('/sounds/' + name + '.wav'));
    a.currentTime = 0;
    a.play().catch(() => {});
  };
  const word = document.getElementById('word');
  const count = document.getElementById('count');
  let n = 0;
  const honk = () => {
    play('honk');
    n++;
    count.hidden = false;
    count.textContent = n === 1 ? 'Honk.' : 'Honk x' + n + '.';
    word.classList.remove('hit');
    void word.offsetWidth;
    word.classList.add('hit');
    count.classList.remove('hit');
    void count.offsetWidth;
    count.classList.add('hit');
  };
  document.getElementById('mascot').addEventListener('click', honk);
  document.querySelectorAll('[data-sound]').forEach((b) =>
    b.addEventListener('click', () => (b.dataset.sound === 'honk' ? honk() : play(b.dataset.sound))));
  document.querySelectorAll('[data-copy]').forEach((b) =>
    b.addEventListener('click', async () => {
      const text = document.getElementById(b.dataset.copy).textContent;
      try { await navigator.clipboard.writeText(text); b.textContent = 'Copied'; }
      catch { b.textContent = 'Select and copy'; }
      setTimeout(() => (b.textContent = 'Copy'), 1800);
    }));
})();

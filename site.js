const video = document.querySelector('video');
const button = document.querySelector('#motion');
function updateMotion(){button.textContent=video.paused?'Увімкнути фон':'Зупинити фон';}
video.addEventListener('loadeddata',()=>{button.hidden=false;updateMotion();});
video.addEventListener('play',updateMotion);
video.addEventListener('pause',updateMotion);
button.onclick=()=>video.paused?video.play().catch(updateMotion):video.pause();
if(!matchMedia('(prefers-reduced-motion: reduce)').matches)video.play().catch(updateMotion);

// Вкажи код свого сайту з GoatCounter, щоб увімкнути статистику.
const counterCode = 'cxfg3180';
if(counterCode && location.protocol==='https:'){
 const base='https://'+counterCode+'.goatcounter.com';
 const script=document.createElement('script');
 script.dataset.goatcounter=base+'/count';
 script.src='https://gc.zgo.at/count.js';
 document.head.append(script);
 fetch(base+'/counter/TOTAL.json').then(r=>{if(!r.ok)throw Error();return r.json()}).then(data=>{document.querySelector('#visitors').textContent='Відвідування · '+data.count}).catch(()=>{document.querySelector('#visitors').textContent='Статистика тимчасово недоступна'});
}
const cards = document.querySelectorAll('#stories article, .frames figure');
if ('IntersectionObserver' in window) {
  const observer = new IntersectionObserver(entries => {
    for (const entry of entries) {
      if (entry.isIntersecting) {
        entry.target.classList.add('arrive');
        observer.unobserve(entry.target);
      }
    }
  });
  cards.forEach((card, index) => {
    card.style.setProperty('--delay', (index % 3) * 80 + 'ms');
    observer.observe(card);
  });
}
for (const input of document.querySelectorAll('[data-slot]')) {
  const slot = input.dataset.slot;
  const media = document.querySelector('#arena-' + slot);
  const caption = document.querySelector('#' + slot + '-label');
  const settings = window.arenaMedia[slot];
  function show(source, title) {
    media.src = source;
    caption.textContent = title;
    if (slot === 'photo') media.alt = title;
  }
  media.addEventListener('error', () => {
    document.querySelector('#media-status').textContent = 'Не вдалося відкрити файл «' + caption.textContent + '». Перевір назву або вибери інший формат.';
  });
  if (settings.file) show('media/' + settings.file, settings.title || settings.file);
  let previewUrl;
  input.addEventListener('change', () => {
    const file = input.files[0];
    if (!file) return;
    if (previewUrl) URL.revokeObjectURL(previewUrl);
    previewUrl = URL.createObjectURL(file);
    document.querySelector('#media-status').textContent = '';
    show(previewUrl, file.name);
  });
}

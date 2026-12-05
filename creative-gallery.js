
const workSamples = JSON.parse(document.getElementById('work-data').textContent);
const workGrid = document.getElementById('work-grid');
const workView = document.getElementById('work-view');
const workMedia = document.getElementById('work-media');
const workFilters = document.querySelector('.work-filters');
function showWork(format) {
  workFilters.querySelectorAll('button').forEach(button => button.setAttribute('aria-pressed', String(button.dataset.format === format)));
  workGrid.replaceChildren();
  workSamples.forEach((sample, index) => {
    if (format === 'Featured' ? !sample.featured : sample.format !== format) return;
    const card = document.createElement('button');
    card.type = 'button';
    card.className = 'work-card';
    card.dataset.sample = index;
    card.setAttribute('aria-haspopup','dialog');
    card.innerHTML = '<span class="work-cover"><img loading="lazy" alt=""></span><span class="work-caption"><small></small><strong></strong></span>';
    card.querySelector('img').src = sample.thumb;
    card.querySelector('small').textContent = sample.label;
    card.querySelector('strong').textContent = sample.title;
    if (sample.format === 'Videos') {
      const play = document.createElement('span');
      play.className = 'work-play'; play.textContent = '▶'; play.setAttribute('aria-hidden','true');
      card.firstElementChild.append(play);
    }
    workGrid.append(card);
  });
}
workFilters.addEventListener('click', event => {
  const button = event.target.closest('button[data-format]');
  if (button) showWork(button.dataset.format);
});
workGrid.addEventListener('click', event => {
  const card = event.target.closest('.work-card');
  if (!card) return;
  const sample = workSamples[Number(card.dataset.sample)];
  document.getElementById('work-view-title').textContent = sample.title;
  document.getElementById('work-kind').textContent = sample.label;
  workMedia.classList.toggle('email', sample.format === 'Emailers');
  if (sample.format === 'Videos') {
    const video = document.createElement('video');
    video.setAttribute('controlslist','nodownload'); video.controls = true; video.playsInline = true; video.preload = 'metadata';
    video.poster = sample.thumb; video.src = sample.src; video.setAttribute('aria-label',sample.title);
    workMedia.replaceChildren(video);
  } else {
    workMedia.replaceChildren();
    const images = sample.series || [{src:sample.src,alt:sample.alt}];
    images.forEach(item => {
      const img = new Image(); img.alt = item.alt; img.src = item.src;
      if (!sample.series) {workMedia.append(img); return;}
      const figure=document.createElement('figure'),caption=document.createElement('figcaption');
      caption.textContent=item.alt;figure.append(img,caption);workMedia.append(figure);
    });
  }
  workView.showModal(); workMedia.scrollTop = 0;
  document.getElementById('work-close').focus();
});
document.getElementById('work-close').addEventListener('click',()=>workView.close());
workView.addEventListener('click',event=>{
  if(event.target!==workView)return;
  const r=workView.getBoundingClientRect();
  if(event.clientX<r.left||event.clientX>r.right||event.clientY<r.top||event.clientY>r.bottom)workView.close();
});
workView.addEventListener('close',()=>{
  const video=workMedia.querySelector('video');
  if(video){video.pause();video.removeAttribute('src');video.load();}
  workMedia.replaceChildren();
});
document.addEventListener('contextmenu', event => {
  if (event.target.closest('img, video, .work-cover, .gal button, .zoom-image')) event.preventDefault();
});
document.addEventListener('dragstart', event => { if(event.target.closest('img,video'))event.preventDefault(); });
showWork('Featured');


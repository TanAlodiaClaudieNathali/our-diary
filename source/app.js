const memories = [
  {id:1,author:'me',name:'Yuna',date:'Oct 7',title:'The walk after dinner',body:'We stayed outside longer than we planned, talking about everything and nothing.',image:'sunset'},
  {id:2,author:'partner',name:'Minho',date:'Oct 7',title:'What I remember',body:'She laughed when the wind turned the umbrella inside out. I hope I never forget that sound.',image:'cafe'},
  {id:3,author:'me',name:'Yuna',date:'Oct 12',title:'A slow Sunday',body:'Coffee, flowers, and nowhere else we needed to be.',image:'flowers'},
  {id:4,author:'partner',name:'Minho',date:'Oct 21',title:'Across the river',body:'The city lights came on one by one while we sat by the water.',image:'river'},
  {id:5,author:'me',name:'Yuna',date:'Sep 28',title:'On the way home',body:'A quiet street and his hand finding mine.',image:'street'},
  {id:6,author:'partner',name:'Minho',date:'Sep 14',title:'Late night promise',body:'We wrote down three places we want to see together.',image:'night'}
];

const translations = {
  en:{home:'Home',diary:'Diary',calendar:'Calendar',gallery:'Gallery',settings:'Settings',newMemory:'New memory',welcomeBack:'Welcome back, Yuna',storyGrows:'Your story keeps growing.',customize:'Customize month',openChapter:'Open this chapter',combined:'Combined',mine:'Mine',partner:'Partner',privateDraft:'Private draft',continueWriting:'Continue writing',thisMonth:'This month',recentMemories:'Recent memories',viewAll:'View all',ourChapters:'Our chapters',allChapters:'All chapters',filters:'Filters',export:'Export',lookBack:'Look back by date',photoStory:'Our story in pictures',makeYours:'Make it yours',editProfile:'Edit profile',language:'Language',languageHelp:'Choose the language used by the interface.',sharedDiary:'Shared diary',storage:'Storage',exportsBackups:'Exports & backups',downloadCopy:'Download a complete copy at any time.',privacy:'Security & privacy',privacyHelp:'Sessions, permissions, and data controls.',privateUntil:'Private until published',writingAs:'Writing as',saved:'Saved',title:'Title',date:'Date',timeOptional:'Time (optional)',story:'Tell the story',photos:'Photos',location:'Location',mood:'Mood',tags:'Tags',favorite:'Mark as favorite',saveDraft:'Save draft',publish:'Publish memory',customizeChapter:'Customize chapter',chapterTitle:'Chapter title',chooseTheme:'Choose a theme',cancel:'Cancel',saveChanges:'Save changes',keepCopy:'Keep your own copy',exportDiary:'Export diary',scope:'Scope',format:'Format',designedPdf:'Designed PDF',picturesOnly:'Pictures only',entriesOnly:'Entries only',everything:'Everything',prepareExport:'Prepare export'},
  ko:{home:'홈',diary:'다이어리',calendar:'캘린더',gallery:'갤러리',settings:'설정',newMemory:'새 추억',welcomeBack:'다시 만나 반가워요, 유나',storyGrows:'우리의 이야기가 자라고 있어요.',customize:'이번 달 꾸미기',openChapter:'이 챕터 열기',combined:'함께 보기',mine:'내 기록',partner:'파트너 기록',privateDraft:'비공개 초안',continueWriting:'이어서 쓰기',thisMonth:'이번 달',recentMemories:'최근 추억',viewAll:'모두 보기',ourChapters:'우리의 챕터',allChapters:'모든 챕터',filters:'필터',export:'내보내기',lookBack:'날짜별로 돌아보기',photoStory:'사진으로 보는 우리 이야기',makeYours:'나답게 설정하기',editProfile:'프로필 편집',language:'언어',languageHelp:'인터페이스에 사용할 언어를 선택하세요.',sharedDiary:'공유 다이어리',storage:'저장 공간',exportsBackups:'내보내기 및 백업',downloadCopy:'언제든 전체 사본을 다운로드하세요.',privacy:'보안 및 개인정보',privacyHelp:'세션, 권한 및 데이터 관리.',privateUntil:'게시 전까지 비공개',writingAs:'작성자',saved:'저장됨',title:'제목',date:'날짜',timeOptional:'시간 (선택)',story:'이야기를 적어보세요',photos:'사진',location:'장소',mood:'기분',tags:'태그',favorite:'즐겨찾기로 표시',saveDraft:'초안 저장',publish:'추억 게시',customizeChapter:'챕터 꾸미기',chapterTitle:'챕터 제목',chooseTheme:'테마 선택',cancel:'취소',saveChanges:'변경 저장',keepCopy:'나만의 사본 보관',exportDiary:'다이어리 내보내기',scope:'범위',format:'형식',designedPdf:'디자인 PDF',picturesOnly:'사진만',entriesOnly:'글만',everything:'전체',prepareExport:'내보내기 준비'},
  id:{home:'Beranda',diary:'Diari',calendar:'Kalender',gallery:'Galeri',settings:'Pengaturan',newMemory:'Kenangan baru',welcomeBack:'Selamat datang kembali, Yuna',storyGrows:'Kisah kalian terus bertumbuh.',customize:'Atur bulan',openChapter:'Buka bab ini',combined:'Gabungan',mine:'Milikku',partner:'Pasangan',privateDraft:'Draf pribadi',continueWriting:'Lanjutkan menulis',thisMonth:'Bulan ini',recentMemories:'Kenangan terbaru',viewAll:'Lihat semua',ourChapters:'Bab-bab kita',allChapters:'Semua bab',filters:'Filter',export:'Ekspor',lookBack:'Lihat berdasarkan tanggal',photoStory:'Kisah kita dalam gambar',makeYours:'Jadikan milikmu',editProfile:'Edit profil',language:'Bahasa',languageHelp:'Pilih bahasa antarmuka.',sharedDiary:'Diari bersama',storage:'Penyimpanan',exportsBackups:'Ekspor & cadangan',downloadCopy:'Unduh salinan lengkap kapan saja.',privacy:'Keamanan & privasi',privacyHelp:'Sesi, izin, dan kontrol data.',privateUntil:'Pribadi sampai diterbitkan',writingAs:'Menulis sebagai',saved:'Tersimpan',title:'Judul',date:'Tanggal',timeOptional:'Waktu (opsional)',story:'Ceritakan kisahnya',photos:'Foto',location:'Lokasi',mood:'Suasana',tags:'Tag',favorite:'Tandai sebagai favorit',saveDraft:'Simpan draf',publish:'Terbitkan kenangan',customizeChapter:'Atur bab',chapterTitle:'Judul bab',chooseTheme:'Pilih tema',cancel:'Batal',saveChanges:'Simpan perubahan',keepCopy:'Simpan salinanmu',exportDiary:'Ekspor diari',scope:'Cakupan',format:'Format',designedPdf:'PDF dengan desain',picturesOnly:'Hanya foto',entriesOnly:'Hanya entri',everything:'Semuanya',prepareExport:'Siapkan ekspor'}
};

const monthData = [
  ['January','A gentle beginning','8 memories','january'],['February','Little love notes','3 memories',''],['March','No entries yet','Start a chapter',''],['April','Spring, together','6 memories','april'],['May','No entries yet','Start a chapter',''],['June','No entries yet','Start a chapter',''],['July','Our summer chapter','15 memories','july'],['August','No entries yet','Start a chapter',''],['September','Ordinary magic','7 memories',''],['October','Our quiet adventures','12 memories','october'],['November','No entries yet','Start a chapter',''],['December','Winter promises','9 memories','december']
];

let currentAuthor = 'all';
const $ = (selector, root=document) => root.querySelector(selector);
const $$ = (selector, root=document) => [...root.querySelectorAll(selector)];

function renderMemories(){
  const filtered = currentAuthor === 'all' ? memories : memories.filter(m => m.author === currentAuthor);
  $('#home-memory-grid').innerHTML = filtered.slice(0,3).map(memoryCard).join('');
  $('#gallery-grid').innerHTML = filtered.filter(m=>m.image).map((m,i)=>`<article class="gallery-item"><div class="memory-image ${m.image}" style="--height:${190+(i%3)*55}px"></div><div class="gallery-caption">${m.date} · ${m.name}<br><strong>${m.title}</strong></div></article>`).join('');
  renderChapter(filtered);
}

function memoryCard(m){return `<article class="memory-card" tabindex="0"><div class="card-image ${m.image}"></div><div class="card-copy"><div class="author-label"><i class="author-dot ${m.author==='partner'?'partner':''}"></i>${m.name} · ${m.date}</div><h4>${m.title}</h4><p>${m.body}</p></div></article>`}

function renderMonths(){
  $('#month-library').innerHTML = monthData.map((m,i)=>`<article class="month-card ${m[3]?'has-memory '+m[3]:''}" data-month="${m[0]}" tabindex="0"><span class="month-number">${String(i+1).padStart(2,'0')}</span><small>${m[0].toUpperCase()} · 2026</small><h3>${m[1]}</h3><small>${m[2]}</small></article>`).join('');
}

function renderChapter(filtered=memories){
  const october=filtered.filter(m=>m.date.startsWith('Oct'));
  $('#chapter-diary-pages').innerHTML=october.map(m=>`<article class="diary-page" data-memory-id="${m.id}"><span class="page-date">${m.date.toUpperCase()} · 2026</span><h3>${m.title}</h3><span class="page-author">${m.name} · ${m.author==='me'?'Seoul Forest':'Han River'}</span>${m.image?`<div class="memory-image ${m.image}"></div>`:''}<p>${m.body}</p></article>`).join('')||'<div class="mini-calendar-note"><strong>No memories match this author filter.</strong></div>';
  $('#chapter-timeline').innerHTML=october.map(m=>`<article class="timeline-entry" data-memory-id="${m.id}"><i class="timeline-dot"></i><div class="timeline-card"><small>${m.date} · ${m.name}</small><h3>${m.title}</h3><p>${m.body}</p></div></article>`).join('');
  $('#chapter-gallery').innerHTML=october.filter(m=>m.image).map((m,i)=>`<article class="gallery-item" data-memory-id="${m.id}"><div class="memory-image ${m.image}" style="--height:${220+(i%2)*60}px"></div><div class="gallery-caption">${m.date} · ${m.name}<br><strong>${m.title}</strong></div></article>`).join('');
}

function renderCalendar(){
  const days=[]; for(let i=28;i<=30;i++) days.push(`<button class="day muted">${i}</button>`); for(let i=1;i<=31;i++) days.push(`<button class="day ${[7,12,21,28].includes(i)?'has-memory':''} ${i===7?'selected':''}">${i}</button>`);
  $('#calendar-days').innerHTML=days.join('');
  $('#day-memory-list').innerHTML=memories.slice(0,2).map(m=>`<div class="day-entry"><div class="avatar ${m.author==='me'?'avatar-me':'avatar-partner'}">${m.name[0]}</div><div><strong>${m.title}</strong><small>${m.name} · ${m.date}</small></div></div>`).join('');
}

function switchScreen(name){
  $$('.screen').forEach(s=>s.classList.toggle('active',s.dataset.screen===name));
  $$('[data-screen-link]').forEach(b=>b.classList.toggle('active',b.dataset.screenLink===name));
  window.scrollTo({top:0,behavior:'smooth'});
}

function showOnboarding(step='choice'){
  $('#welcome').classList.add('is-hidden');
  $('#app-shell').classList.add('is-hidden');
  $('#onboarding').classList.remove('is-hidden');
  $$('.onboarding-step').forEach(el=>el.classList.toggle('active',el.dataset.step===step));
  const order={choice:'1 of 3',create:'2 of 3',invite:'3 of 3',join:'2 of 2'};
  $('#step-label').textContent=order[step]||'';
}

function enterMock(){
  $('#welcome').classList.add('is-hidden');
  $('#onboarding').classList.add('is-hidden');
  $('#app-shell').classList.remove('is-hidden');
  window.scrollTo(0,0);
  toast('Welcome to your offline diary mock');
}

function openModal(name){
  $('#modal-backdrop').hidden=false;
  $$('[data-modal]').forEach(m=>m.hidden=m.dataset.modal!==name);
  document.body.style.overflow='hidden';
}

function closeModal(){
  $('#modal-backdrop').hidden=true; $$('[data-modal]').forEach(m=>m.hidden=true); document.body.style.overflow='';
}

function toast(message){const t=$('#toast');t.textContent=message;t.classList.add('show');clearTimeout(window.toastTimer);window.toastTimer=setTimeout(()=>t.classList.remove('show'),2600)}

function openPanel(type){
  const panels={
    search:{kicker:'Find a memory',title:'Search the diary',html:`<div class="panel-search"><input id="panel-search-input" placeholder="Try “walk” or “Seoul”"><button id="panel-search-go">Search</button></div><div class="panel-results" id="panel-results"><div class="panel-result" data-panel-memory="1"><div class="avatar avatar-me">Y</div><div><strong>The walk after dinner</strong><small>Yuna · October 7 · Seoul Forest</small></div></div></div>`},
    notifications:{kicker:'Recent activity',title:'Notifications',html:`<div class="notification-list"><div class="notification-item"><i></i><div><strong>Minho added a memory</strong><small>What I remember · October 7</small></div></div><div class="notification-item"><i></i><div><strong>October design updated</strong><small>Rose paper · 2 days ago</small></div></div></div>`},
    filters:{kicker:'Narrow the story',title:'Filters',html:`<div class="panel-options"><label class="panel-option"><span>Favorites only</span><input type="checkbox"></label><label class="panel-option"><span>With photographs</span><input type="checkbox"></label><label class="panel-option"><span>Text only</span><input type="checkbox"></label><label class="panel-option"><span>Location: Seoul</span><input type="checkbox"></label></div><div class="panel-actions"><button class="panel-apply">Apply mock filters</button><button class="panel-clear">Clear</button></div>`},
    profile:{kicker:'Personal settings',title:'Your profile',html:`<div class="join-preview"><div class="avatar avatar-me large">Y</div><div><small>Display name</small><h2>Yuna</h2><p>English · Asia/Seoul<br>yuna@example.com</p></div></div><div class="panel-actions"><button>Edit display name</button><button>Change mock avatar</button></div>`},
    diary:{kicker:'Two people, one diary',title:'Our Diary',html:`<p class="panel-copy">Yuna and Minho are equal members. Each person edits only their own entries; both can read published memories.</p><div class="panel-stat-grid"><div class="panel-stat"><strong>2</strong><small>members</small></div><div class="panel-stat"><strong>60</strong><small>memories</small></div><div class="panel-stat"><strong>128</strong><small>photos</small></div></div>`},
    storage:{kicker:'Private object storage',title:'Storage',html:`<div class="storage-line"><span>3.2 GB used</span><span>10 GB mock allowance</span></div><div class="storage-bar"><i></i></div><div class="panel-stat-grid"><div class="panel-stat"><strong>2.8 GB</strong><small>originals</small></div><div class="panel-stat"><strong>280 MB</strong><small>display</small></div><div class="panel-stat"><strong>120 MB</strong><small>exports</small></div></div><p class="panel-copy">Offline preview only. No Cloudflare account is contacted.</p>`},
    security:{kicker:'Private by design',title:'Security & privacy',html:`<div class="panel-options"><div class="panel-option"><span>Mock session</span><b>Local only</b></div><div class="panel-option"><span>Location tracking</span><b>Off</b></div><div class="panel-option"><span>External connections</span><b>None</b></div></div><p class="panel-copy">This prototype does not authenticate, upload, synchronize, or contact external services.</p>`}
  };
  const panel=panels[type]||{kicker:'Offline preview',title:'Coming in the full app',html:'<p class="panel-copy">This control is represented in the mock and will be connected during production implementation.</p>'};
  $('#panel-kicker').textContent=panel.kicker; $('#panel-title').textContent=panel.title; $('#panel-content').innerHTML=panel.html; openModal('panel');
}

function setLanguage(lang){
  document.documentElement.lang=lang;
  $$('[data-i18n]').forEach(el=>{const value=translations[lang]?.[el.dataset.i18n];if(value)el.textContent=value});
  $('#app-language').value=lang; $('#welcome-language').value=lang;
  localStorage.setItem('our-diary-mock-language',lang);
}

$('#mock-login').addEventListener('click',()=>showOnboarding('choice'));
$('#onboarding-back').addEventListener('click',()=>{
  const active=$('.onboarding-step.active')?.dataset.step;
  if(active==='choice'){ $('#onboarding').classList.add('is-hidden'); $('#welcome').classList.remove('is-hidden'); }
  else showOnboarding('choice');
});
$('#choose-create').addEventListener('click',()=>showOnboarding('create'));
$('#choose-join').addEventListener('click',()=>showOnboarding('join'));
$('#create-diary-next').addEventListener('click',()=>showOnboarding('invite'));
$('#preview-partner').addEventListener('click',()=>showOnboarding('join'));
$('#enter-diary').addEventListener('click',enterMock);
$('#accept-invite').addEventListener('click',enterMock);
$('#copy-code').addEventListener('click',()=>toast('Mock code selected — nothing was shared'));
$$('.setup-themes button').forEach(el=>el.addEventListener('click',()=>{$$('.setup-themes button').forEach(x=>x.classList.remove('active'));el.classList.add('active')}));
$('#restart-mock').addEventListener('click',()=>{$('#app-shell').classList.add('is-hidden');$('#onboarding').classList.add('is-hidden');$('#welcome').classList.remove('is-hidden');window.scrollTo(0,0)});
$$('[data-screen-link]').forEach(el=>el.addEventListener('click',e=>{e.preventDefault();switchScreen(el.dataset.screenLink)}));
$$('[data-open-modal]').forEach(el=>el.addEventListener('click',()=>openModal(el.dataset.openModal)));
$$('.close-modal').forEach(el=>el.addEventListener('click',closeModal));
$('#modal-backdrop').addEventListener('click',e=>{if(e.target===e.currentTarget)closeModal()});
document.addEventListener('keydown',e=>{if(e.key==='Escape')closeModal()});

$$('.filter-pill').forEach(el=>el.addEventListener('click',()=>{
  currentAuthor=el.dataset.author;
  $$('.filter-pill').forEach(p=>p.classList.toggle('active',p.dataset.author===currentAuthor));
  renderMemories();
}));

$('#mock-photo').addEventListener('click',e=>{e.currentTarget.classList.toggle('added');$('#mock-attachments').innerHTML=e.currentTarget.classList.contains('added')?'<span class="attachment-chip">▧ 2 original photos · 12.8 MB</span>':''});
$('#mock-location').addEventListener('click',e=>{e.currentTarget.classList.toggle('added');const chip='<span class="attachment-chip">⌖ Seoul Forest · approximate</span>';if(e.currentTarget.classList.contains('added'))$('#mock-attachments').insertAdjacentHTML('beforeend',chip);else $$('.attachment-chip').filter(x=>x.textContent.includes('Seoul')).forEach(x=>x.remove())});
$$('.attachment-row button').filter(x=>!['mock-photo','mock-location'].includes(x.id)).forEach(button=>button.addEventListener('click',()=>{button.classList.toggle('added');toast(`${button.textContent.trim()} ${button.classList.contains('added')?'added':'removed'}`)}));

$('#entry-form').addEventListener('submit',e=>{
  e.preventDefault(); const title=$('#memory-title').value.trim()||'A new memory'; const body=$('#memory-body').value.trim()||'A moment worth keeping.';
  memories.unshift({id:Date.now(),author:'me',name:'Yuna',date:'Oct 7',title,body,image:$('#mock-photo').classList.contains('added')?'flowers':''});
  renderMemories(); closeModal(); toast('Memory published — visible to Minho'); e.currentTarget.reset();
});

$$('.theme-choice').forEach(el=>el.addEventListener('click',()=>{$$('.theme-choice').forEach(x=>x.classList.remove('active'));el.classList.add('active');document.body.dataset.theme=el.dataset.theme==='rose'?'':el.dataset.theme}));
$('#chapter-title-input').addEventListener('input',e=>$('#theme-preview-title').textContent=e.target.value||'October 2026');
$('#save-theme').addEventListener('click',()=>{closeModal();toast('October design updated')});
$('#save-theme').addEventListener('click',()=>{$('#chapter-display-title').textContent=$('#chapter-title-input').value||'Our quiet adventures'});
$$('[data-month-view]').forEach(button=>button.addEventListener('click',()=>{
  $$('[data-month-view]').forEach(x=>x.classList.toggle('active',x===button));
  $$('[data-month-panel]').forEach(x=>x.classList.toggle('active',x.dataset.monthPanel===button.dataset.monthView));
}));
$$('.export-options button').forEach(el=>el.addEventListener('click',()=>{$$('.export-options button').forEach(x=>x.classList.remove('selected'));el.classList.add('selected')}));
$$('.choice-chip').forEach(el=>el.addEventListener('click',()=>{$$('.choice-chip').forEach(x=>x.classList.remove('active'));el.classList.add('active')}));
$('#prepare-export').addEventListener('click',()=>{closeModal();toast('Mock export queued — no file will be created')});
function openMemoryDetail(memory){
  $('#detail-date').textContent=memory.date+' · 2026';
  $('#detail-title').textContent=memory.title;
  $('#detail-author').textContent=memory.name;
  $('#detail-avatar').textContent=memory.name[0];
  $('#detail-avatar').className=`avatar ${memory.author==='me'?'avatar-me':'avatar-partner'}`;
  $('#detail-location').textContent=memory.author==='me'?'⌖ Seoul Forest · 19:20':'⌖ Han River · 22:10';
  $('#detail-body').textContent=memory.body;
  $('#detail-photo').className=`detail-photo ${memory.image||'sunset'}`;
  openModal('memory');
}
document.addEventListener('click',e=>{
  const month=e.target.closest('.month-card');
  if(month){
    if(month.dataset.month==='October') switchScreen('month');
    else toast(`${month.dataset.month} opens the same chapter layout in the finished app`);
  }
  const card=e.target.closest('.memory-card');
  if(card){const title=$('h4',card)?.textContent;const memory=memories.find(m=>m.title===title);if(memory)openMemoryDetail(memory)}
  const gallery=e.target.closest('.gallery-item');
  if(gallery){const title=$('strong',gallery)?.textContent;const memory=memories.find(m=>m.title===title);if(memory)openMemoryDetail(memory)}
  const chapterMemory=e.target.closest('[data-memory-id]');
  if(chapterMemory){const memory=memories.find(m=>String(m.id)===chapterMemory.dataset.memoryId);if(memory)openMemoryDetail(memory)}
});
$('#mock-download').addEventListener('click',()=>toast('Offline mock only — no download was created'));
$('#search-button').addEventListener('click',()=>openPanel('search'));
$('.notification').addEventListener('click',()=>openPanel('notifications'));
$('#diary-filter').addEventListener('click',()=>openPanel('filters'));
$$('.screen-heading .soft-button').filter(x=>x.textContent.includes('Filter')).forEach(x=>x.addEventListener('click',()=>openPanel('filters')));
$$('.settings-card').forEach(card=>card.addEventListener('click',e=>{
  if(e.target.matches('select,option'))return;
  const heading=$('h3',card)?.textContent||'';
  if(card.classList.contains('profile-settings'))openPanel('profile');
  else if(heading.includes('Diary')||heading.includes('다이어리')||heading.includes('Diari'))openPanel('diary');
  else if(heading.includes('Storage')||heading.includes('저장')||heading.includes('Penyimpanan'))openPanel('storage');
  else if(heading.includes('Security')||heading.includes('보안')||heading.includes('Keamanan'))openPanel('security');
}));
document.addEventListener('click',e=>{
  if(e.target.closest('.panel-apply')){closeModal();toast('Mock filters applied')}
  if(e.target.closest('.panel-clear')){$$('#panel-content input[type=checkbox]').forEach(x=>x.checked=false);toast('Filters cleared')}
  const panelAction=e.target.closest('.panel-actions button:not(.panel-apply):not(.panel-clear)');if(panelAction)toast(`${panelAction.textContent.trim()} is simulated locally`)
  const result=e.target.closest('[data-panel-memory]');if(result){const memory=memories.find(m=>String(m.id)===result.dataset.panelMemory);if(memory)openMemoryDetail(memory)}
  if(e.target.id==='panel-search-go'){const query=$('#panel-search-input')?.value.trim();toast(query?`Showing mock results for “${query}”`:'Type something to search')}
});
$$('.year-step').forEach(button=>button.addEventListener('click',()=>{const year=$('#library-year');year.textContent=String(Number(year.textContent)+Number(button.dataset.yearStep));toast(`Showing ${year.textContent} chapter preview`)}));
$('#calendar-days').addEventListener('click',e=>{const day=e.target.closest('.day');if(!day||day.classList.contains('muted'))return;$$('.day').forEach(x=>x.classList.remove('selected'));day.classList.add('selected');const number=day.textContent;$('.day-memories .eyebrow').textContent=`October ${number}`;$('.day-memories h3').textContent=['7','12','21','28'].includes(number)?'Memories from this day':'No memories yet';toast(`October ${number} selected`)});
$$('.calendar-month button').forEach(button=>button.addEventListener('click',()=>toast('Month navigation is clickable in the mock')));
$('#app-language').addEventListener('change',e=>setLanguage(e.target.value));
$('#welcome-language').addEventListener('change',e=>setLanguage(e.target.value));

renderMemories(); renderMonths(); renderCalendar(); setLanguage(localStorage.getItem('our-diary-mock-language')||'en');

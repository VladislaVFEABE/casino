
import { loadUser, saveUser, clearUser, updateBalanceDisplay } from './utils/storage.js';
import { addHistory, getHistory } from './utils/history.js';

// Переменная: let user = loadUser();
let user = loadUser();
// Функция: const defaultUser = ()=>({name:null,balance:1000,gems:0,level:1,xp:0,wins:0,games:0,avatar:'avatar1.png',lastDaily:0});
const defaultUser = ()=>({name:null,balance:1000,gems:0,level:1,xp:0,wins:0,games:0,avatar:'avatar1.png',lastDaily:0});
if(!user) user = defaultUser();

// Переменная: const loginScreen = document.getElementById('loginScreen');
const loginScreen = document.getElementById('loginScreen');
// Переменная: const casinoScreen = document.getElementById('casinoScreen');
const casinoScreen = document.getElementById('casinoScreen');
// Переменная: const btnLogin = document.getElementById('btnLogin');
const btnLogin = document.getElementById('btnLogin');
// Переменная: const logoutBtn = document.getElementById('logoutBtn');
const logoutBtn = document.getElementById('logoutBtn');
// Переменная: const userNameEl = document.getElementById('userName');
const userNameEl = document.getElementById('userName');
// Переменная: const userAvatarEl = document.getElementById('userAvatar');
const userAvatarEl = document.getElementById('userAvatar');
// Переменная: const balanceVal = document.getElementById('balanceVal');
const balanceVal = document.getElementById('balanceVal');
// Переменная: const gameArea = document.getElementById('gameArea');
const gameArea = document.getElementById('gameArea');
// Переменная: const gameMenu = document.getElementById('gameMenu');
const gameMenu = document.getElementById('gameMenu');
// Переменная: const dailyBtn = document.getElementById('dailyBonusBtn');
const dailyBtn = document.getElementById('dailyBonusBtn');
// Переменная: const logo = document.getElementById('logo');
const logo = document.getElementById('logo');

// Функция: function showToast(txt){
function showToast(txt){
// Переменная: const t = document.createElement('div'); t.className='toast'; t.innerText = txt;
  const t = document.createElement('div'); t.className='toast'; t.innerText = txt;
// Функция: document.body.appendChild(t); setTimeout(()=>t.remove(),3500);
  document.body.appendChild(t); setTimeout(()=>t.remove(),3500);
}

// Функция: function refreshUI(){ const u = loadUser()||user; user = u; updateBalanceDisplay(); userNameEl.textContent = user.name; userAvatarEl.src = 'assets/img/'+user.avatar; }
function refreshUI(){ const u = loadUser()||user; user = u; updateBalanceDisplay(); userNameEl.textContent = user.name; userAvatarEl.src = 'assets/img/'+user.avatar; }
// Функция: function save(u){ localStorage.setItem('uc_user', JSON.stringify(u)); }
function save(u){ localStorage.setItem('uc_user', JSON.stringify(u)); }

// avatar select
// Функция: document.querySelectorAll('.avatar').forEach(img=>{
document.querySelectorAll('.avatar').forEach(img=>{
// Функция: img.addEventListener('click', ()=>{
  img.addEventListener('click', ()=>{
// Функция: document.querySelectorAll('.avatar').forEach(x=>x.classList.remove('sel'));
    document.querySelectorAll('.avatar').forEach(x=>x.classList.remove('sel'));
    img.classList.add('sel'); document.getElementById('username').dataset.avatar = img.dataset.name;
  });
});

// Функция: btnLogin.addEventListener('click', ()=>{
btnLogin.addEventListener('click', ()=>{
// Переменная: const name = document.getElementById('username').value.trim();
  const name = document.getElementById('username').value.trim();
  if(!name) return alert('Введите имя');
  user = defaultUser(); user.name = name; user.avatar = document.getElementById('username').dataset.avatar || 'avatar1.png';
  save(user); loginScreen.classList.add('hidden'); casinoScreen.classList.remove('hidden'); refreshUI(); renderLobby();
});

// Функция: logoutBtn.addEventListener('click', ()=>{ clearUser(); location.reload(); });
logoutBtn.addEventListener('click', ()=>{ clearUser(); location.reload(); });

// menu
// Функция: gameMenu.addEventListener('click', (e)=>{ const b = e.target.closest('button'); if(!b) return; loadGame(b.dataset.game); });
gameMenu.addEventListener('click', (e)=>{ const b = e.target.closest('button'); if(!b) return; loadGame(b.dataset.game); });

// Функция: function loadGame(name){
function loadGame(name){
  if(!name || name==='lobby'){ renderLobby(); return; }
// Функция: import(`./games/${name}.js`).then(mod=>{ gameArea.innerHTML=''; mod.default(gameArea, user, onUserChange); }).catch(()=>{ gameArea.innerHTML='<p>Ошибка загрузки</p>'; });
  import(`./games/${name}.js`).then(mod=>{ gameArea.innerHTML=''; mod.default(gameArea, user, onUserChange); }).catch(()=>{ gameArea.innerHTML='<p>Ошибка загрузки</p>'; });
}

// Функция: function onUserChange(newUser){ user=newUser; save(user); refreshUI(); }
function onUserChange(newUser){ user=newUser; save(user); refreshUI(); }

// daily bonus
// Функция: dailyBtn.addEventListener('click', ()=>{
dailyBtn.addEventListener('click', ()=>{
// Переменная: const now = Date.now();
  const now = Date.now();
  if(now - (user.lastDaily||0) < 24*3600*1000){ showToast('Бонус уже получен'); return; }
  user.balance += 1000; user.lastDaily = now; save(user); refreshUI(); addHistory('Ежедневный бонус +1000'); showToast('+1000');
});

// mobile secret: 5 taps on logo
// Функция: let taps = 0; logo.addEventListener('click', ()=>{ taps++; if(taps>=5){ taps=0; user.balance+=5000; save(user); refreshUI(); addHistory('Секретный чит +5000'); showToast('Чит активирован +5000'); } setTimeout(()=>taps=0,1200); });
let taps = 0; logo.addEventListener('click', ()=>{ taps++; if(taps>=5){ taps=0; user.balance+=5000; save(user); refreshUI(); addHistory('Секретный чит +5000'); showToast('Чит активирован +5000'); } setTimeout(()=>taps=0,1200); });

// cheat button top
// Функция: document.getElementById('cheatBtn').addEventListener('click', ()=>{ user.balance+=500; save(user); refreshUI(); showToast('+500'); });
document.getElementById('cheatBtn').addEventListener('click', ()=>{ user.balance+=500; save(user); refreshUI(); showToast('+500'); });

// initial
if(loadUser()){ loginScreen.classList.add('hidden'); casinoScreen.classList.remove('hidden'); refreshUI(); renderLobby(); }
else { loginScreen.classList.remove('hidden'); casinoScreen.classList.add('hidden'); }

// Функция: function renderLobby(){
function renderLobby(){
  gameArea.innerHTML = `<h3>Лобби</h3><p>Выберите игру в меню</p>
    <div class="grid"><button onclick="loadGame('wheel')">Колесо</button><button onclick="loadGame('slots')">Слоты</button>
    <button onclick="loadGame('dice')">Кубик</button><button onclick="loadGame('guess')">Угадай</button>
    <button onclick="loadGame('blackjack')">Блэкджек</button><button onclick="loadGame('shop')">Магазин</button></div>`;
  window.loadGame = loadGame;
}

// helper pages
// Функция: window.showHistoryPage = ()=>{ const h = getHistory(); gameArea.innerHTML = '<h3>История</h3>'+h.map(i=>`<div>${new Date(i.time).toLocaleString()}: ${i.entry}</div>`).join(''); };
window.showHistoryPage = ()=>{ const h = getHistory(); gameArea.innerHTML = '<h3>История</h3>'+h.map(i=>`<div>${new Date(i.time).toLocaleString()}: ${i.entry}</div>`).join(''); };
// Функция: window.showAchievements = ()=>{ const arr = JSON.parse(localStorage.getItem('uc_ach')||'[]'); gameArea.innerHTML = '<h3>Ачивки</h3>'+(arr.length?'<ul>'+arr.map(a=>`<li>${a}</li>`).join('')+'</ul>':'<p>Нет ачивок</p>'); };
window.showAchievements = ()=>{ const arr = JSON.parse(localStorage.getItem('uc_ach')||'[]'); gameArea.innerHTML = '<h3>Ачивки</h3>'+(arr.length?'<ul>'+arr.map(a=>`<li>${a}</li>`).join('')+'</ul>':'<p>Нет ачивок</p>'); };
// Функция: window.showSettings = ()=>{ gameArea.innerHTML = '<h3>Настройки</h3><button onclick=\"document.documentElement.classList.toggle(\\'light\\')\">Переключить тему</button>'; };
window.showSettings = ()=>{ gameArea.innerHTML = '<h3>Настройки</h3><button onclick=\"document.documentElement.classList.toggle(\\'light\\')\">Переключить тему</button>'; };

// Функция: window.unlockAchievement = function(text){ const arr = JSON.parse(localStorage.getItem('uc_ach')||'[]'); if(!arr.includes(text)){ arr.push(text); localStorage.setItem('uc_ach', JSON.stringify(arr)); addHistory('Ачивка: '+text); showToast('Ачивка: '+text); } }
window.unlockAchievement = function(text){ const arr = JSON.parse(localStorage.getItem('uc_ach')||'[]'); if(!arr.includes(text)){ arr.push(text); localStorage.setItem('uc_ach', JSON.stringify(arr)); addHistory('Ачивка: '+text); showToast('Ачивка: '+text); } }

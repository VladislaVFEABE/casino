
// Функция: export default function(container,user,onUserChange){
export default function(container,user,onUserChange){
  container.innerHTML = `<h3>Колесо Фортуны</h3><canvas id="wheelCanvas" width="320" height="320"></canvas><div><button id="spinBtn">Крутить (ставка 100)</button></div><p id="res"></p>`;
// Переменная: const canvas = container.querySelector('#wheelCanvas'); const ctx = canvas.getContext('2d');
  const canvas = container.querySelector('#wheelCanvas'); const ctx = canvas.getContext('2d');
// Переменная: const sectors = ['+500','+1000','Пусто','x2','+200','-100','Джекпот +5000','+300']; const colors=['#f9c74f','#f94144','#90be6d','#577590','#f8961e','#f3722c','#43aa8b','#577590']; const deg=360/sectors.length;
  const sectors = ['+500','+1000','Пусто','x2','+200','-100','Джекпот +5000','+300']; const colors=['#f9c74f','#f94144','#90be6d','#577590','#f8961e','#f3722c','#43aa8b','#577590']; const deg=360/sectors.length;
// Функция: function draw(){ const cx=canvas.width/2,cy=canvas.height/2,r=cx-10; for(let i=0;i<sectors.length;i++){ ctx.beginPath(); ctx.moveTo(cx,cy); ctx.arc(cx,cy,r,(i*deg-90)*Math.PI/180,((i+1)*deg-90)*Math.PI/180); ctx.fillStyle=colors[i%colors.length]; ctx.fill(); ctx.save(); ctx.translate(cx,cy); ctx.rotate(((i+0.5)*deg-90)*Math.PI/180); ctx.fillStyle='#000'; ctx.font='12px Arial'; ctx.fillText(sectors[i], r*0.6, 4); ctx.restore(); } }
  function draw(){ const cx=canvas.width/2,cy=canvas.height/2,r=cx-10; for(let i=0;i<sectors.length;i++){ ctx.beginPath(); ctx.moveTo(cx,cy); ctx.arc(cx,cy,r,(i*deg-90)*Math.PI/180,((i+1)*deg-90)*Math.PI/180); ctx.fillStyle=colors[i%colors.length]; ctx.fill(); ctx.save(); ctx.translate(cx,cy); ctx.rotate(((i+0.5)*deg-90)*Math.PI/180); ctx.fillStyle='#000'; ctx.font='12px Arial'; ctx.fillText(sectors[i], r*0.6, 4); ctx.restore(); } }
  draw();
// Функция: container.querySelector('#spinBtn').addEventListener('click', ()=>{
  container.querySelector('#spinBtn').addEventListener('click', ()=>{
    if(user.balance<100){ alert('Недостаточно монет'); return; }
    user.balance-=100;
// Переменная: const spin = Math.floor(Math.random()*360 + 720 + Math.random()*360);
    const spin = Math.floor(Math.random()*360 + 720 + Math.random()*360);
// Переменная: const angle = spin%360;
    const angle = spin%360;
// Переменная: const idx = Math.floor((angle/deg))%sectors.length;
    const idx = Math.floor((angle/deg))%sectors.length;
// Переменная: const res = sectors[idx];
    const res = sectors[idx];
    if(res.startsWith('+')) user.balance += parseInt(res.replace('+',''))||0;
    else if(res==='x2') user.balance*=2;
    else if(res.startsWith('-')) user.balance-=parseInt(res.replace('-',''))||0;
    else if(res.includes('Джекпот')) user.balance+=5000;
    onUserChange(user);
    container.querySelector('#res').textContent = 'Результат: '+res;
    if(res.includes('Джекпот')) window.unlockAchievement('Джекпот!');
  });
}

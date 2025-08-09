
// Функция: export default function(container,user,onUserChange){
export default function(container,user,onUserChange){
  container.innerHTML = `<h3>Слоты</h3><div id="reels" style="font-size:36px">🍒 🍒 🍒</div><button id="spin">Крутить (ставка 100)</button><p id="r"></p>`;
// Переменная: const reels=['🍒','🍋','🔔','💎','7️⃣'];
  const reels=['🍒','🍋','🔔','💎','7️⃣'];
// Функция: container.querySelector('#spin').addEventListener('click', ()=>{
  container.querySelector('#spin').addEventListener('click', ()=>{
    if(user.balance<100){ alert('Недостаточно монет'); return; }
    user.balance-=100;
// Функция: const r=[0,1,2].map(()=>reels[Math.floor(Math.random()*reels.length)]);
    const r=[0,1,2].map(()=>reels[Math.floor(Math.random()*reels.length)]);
    container.querySelector('#reels').textContent = r.join(' ');
    if(r[0]===r[1] && r[1]===r[2]){ user.balance+=1200; container.querySelector('#r').textContent='Джекпот +1200'; window.unlockAchievement('Слот Джекпот'); }
    else container.querySelector('#r').textContent='Ничего';
    onUserChange(user);
  });
}

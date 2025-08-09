
// Функция: export default function(container,user,onUserChange){
export default function(container,user,onUserChange){
  container.innerHTML = `<h3>Магазин</h3><div><button id="buy">Купить скин (1000)</button></div><p id="mres"></p>`;
// Функция: container.querySelector('#buy').addEventListener('click', ()=>{
  container.querySelector('#buy').addEventListener('click', ()=>{
    if(user.balance<1000){ alert('Недостаточно'); return; }
    user.balance-=1000; user.level=(user.level||1)+1; onUserChange(user); container.querySelector('#mres').textContent='Скин куплен, уровень +1'; window.unlockAchievement('Куплен скин');
  });
}

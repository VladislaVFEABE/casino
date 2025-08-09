
// Функция: export default function(container,user,onUserChange){
export default function(container,user,onUserChange){
  container.innerHTML = `<h3>Кубик</h3><button id="roll">Бросить (ставка 100)</button><p id="dres"></p>`;
// Функция: container.querySelector('#roll').addEventListener('click', ()=>{
  container.querySelector('#roll').addEventListener('click', ()=>{
    if(user.balance<100){ alert('Недостаточно монет'); return; }
    user.balance-=100;
// Переменная: const r=Math.floor(Math.random()*6)+1; let txt='';
    const r=Math.floor(Math.random()*6)+1; let txt='';
    if(r===6){ user.balance+=2000; txt='Джекпот! +2000'; window.unlockAchievement('Джекпот Кубик'); }
    else if(r>=4){ user.balance+=500; txt=`Выпало ${r}, +500`; }
    else txt=`Выпало ${r}, -100`;
    container.querySelector('#dres').textContent = txt;
    onUserChange(user);
  });
}

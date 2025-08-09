
// Функция: export default function(container,user,onUserChange){
export default function(container,user,onUserChange){
  container.innerHTML = `<h3>Угадай число (1-20)</h3><input id="g" type="number" min="1" max="20"/><button id="b">Угадать (50)</button><p id="res"></p>`;
// Функция: container.querySelector('#b').addEventListener('click', ()=>{
  container.querySelector('#b').addEventListener('click', ()=>{
    if(user.balance<50){ alert('Недостаточно монет'); return; }
// Переменная: const guess = parseInt(container.querySelector('#g').value);
    const guess = parseInt(container.querySelector('#g').value);
// Переменная: const correct = Math.floor(Math.random()*20)+1; user.balance-=50;
    const correct = Math.floor(Math.random()*20)+1; user.balance-=50;
    if(guess===correct){ user.balance+=800; container.querySelector('#res').textContent='Угадал +800'; window.unlockAchievement('Угадал число'); }
    else container.querySelector('#res').textContent=`Не угадал, было ${correct}`;
    onUserChange(user);
  });
}

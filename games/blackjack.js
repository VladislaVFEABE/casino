
// Функция: export default function(container,user,onUserChange){
export default function(container,user,onUserChange){
  container.innerHTML = `<h3>Блэкджек (упрощ.)</h3><button id="deal">Раздать (200)</button><div id="r"></div>`;
// Функция: container.querySelector('#deal').addEventListener('click', ()=>{
  container.querySelector('#deal').addEventListener('click', ()=>{
    if(user.balance<200){ alert('Недостаточно монет'); return; }
    user.balance-=200;
// Функция: const draw=()=>Math.floor(Math.random()*11)+1; const p=draw()+draw(); const d=draw()+draw();
    const draw=()=>Math.floor(Math.random()*11)+1; const p=draw()+draw(); const d=draw()+draw();
// Переменная: let txt=`Вы:${p} Дилер:${d}. `; if(p>21) txt+='Проиграл'; else if(p>d){ user.balance+=400; txt+='Вы выиграли +400'; window.unlockAchievement('Блэкджек Победа'); } else txt+='Проиграл';
    let txt=`Вы:${p} Дилер:${d}. `; if(p>21) txt+='Проиграл'; else if(p>d){ user.balance+=400; txt+='Вы выиграли +400'; window.unlockAchievement('Блэкджек Победа'); } else txt+='Проиграл';
    container.querySelector('#r').textContent = txt; onUserChange(user);
  });
}

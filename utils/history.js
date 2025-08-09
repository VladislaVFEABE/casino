
// Функция: export function addHistory(entry){
export function addHistory(entry){
// Переменная: const log = JSON.parse(localStorage.getItem('uc_history')||'[]');
  const log = JSON.parse(localStorage.getItem('uc_history')||'[]');
  log.unshift({time:Date.now(),entry});
  if(log.length>200) log.pop();
  localStorage.setItem('uc_history', JSON.stringify(log));
}
// Функция: export function getHistory(){ return JSON.parse(localStorage.getItem('uc_history')||'[]'); }
export function getHistory(){ return JSON.parse(localStorage.getItem('uc_history')||'[]'); }

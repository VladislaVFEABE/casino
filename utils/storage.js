
// Функция: export function loadUser(){ return JSON.parse(localStorage.getItem('uc_user')||'null'); }
export function loadUser(){ return JSON.parse(localStorage.getItem('uc_user')||'null'); }
// Функция: export function saveUser(u){ localStorage.setItem('uc_user', JSON.stringify(u)); }
export function saveUser(u){ localStorage.setItem('uc_user', JSON.stringify(u)); }
// Функция: export function clearUser(){ localStorage.removeItem('uc_user'); }
export function clearUser(){ localStorage.removeItem('uc_user'); }
// Функция: export function updateBalanceDisplay(){
export function updateBalanceDisplay(){
// Переменная: const el = document.getElementById('balanceVal');
  const el = document.getElementById('balanceVal');
// Переменная: if(el){ const u = loadUser(); el.textContent = u ? u.balance : 0; }
  if(el){ const u = loadUser(); el.textContent = u ? u.balance : 0; }
}

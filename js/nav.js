// التنقل بين الشاشات من الشريط الجانبي
function showScreen(id, btn) {
  document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
  document.getElementById(id).classList.add('active');
  document.querySelectorAll('.nav').forEach(n => n.classList.remove('active'));
  btn.classList.add('active');
}

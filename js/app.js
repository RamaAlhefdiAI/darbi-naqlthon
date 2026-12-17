// منطق دربي
let currentStation = 'محطة الجامعة';
let buses = [];

function crowdText(c) {
  if (c >= 75) return ['مزدحمة', '#e05252'];
  if (c >= 45) return ['متوسطة', '#f0b429'];
  return ['فاضية', '#27ae60'];
}

// الأفضل مو دايماً الأقرب، الزحمة تفرق
function score(bus) { return bus.minutes + bus.crowd / 10; }

function render() {
  const sorted = [...buses].sort((a, b) => score(a) - score(b));
  document.getElementById('busList').innerHTML = sorted.map((bus, i) => {
    const [text, color] = crowdText(bus.crowd);
    return `
    <div class="card item">
      <div class="row"><b>${bus.route}</b>${i === 0 ? '<span>الأفضل لك</span>' : ''}</div>
      <p>توصل بعد <b>${bus.minutes} دقائق</b> — الازدحام: ${text} — مقاعد فاضية: ${bus.seats}</p>
      <div class="bar"><i style="width:${bus.crowd}%;background:${color}"></i></div>
    </div>`;
  }).join('');
  const best = sorted[0];
  document.getElementById('tip').textContent =
    'نصيحة دربي: ' + best.route + ' بعد ' + best.minutes +
    ' دقائق هي أسرع وأريح خيار من ' + currentStation + '.';
}

function pickStation(name) {
  currentStation = name;
  buses = data[name].map(b => ({ ...b }));
  document.querySelectorAll('#stations button').forEach(btn =>
    btn.classList.toggle('active', btn.textContent === name));
  render();
}

document.getElementById('stations').innerHTML =
  Object.keys(data).map(name =>
    `<button onclick="pickStation('${name}')">${name}</button>`).join('');

setInterval(() => {
  buses.forEach(bus => {
    if (bus.minutes > 1) bus.minutes--;
    bus.crowd = Math.max(5, Math.min(95, bus.crowd + Math.round(Math.random() * 10 - 5)));
    bus.seats = Math.max(0, 40 - Math.round(bus.crowd * 0.4));
  });
  render();
}, 20000);

pickStation(currentStation);

const theme = document.querySelector('#tema');
const cost = document.querySelector('#maliyet');
const margin = document.querySelector('#marj');
const form = document.querySelector('form');
const email = document.querySelector('#eposta');
const message = document.querySelector('#mesaj');
const result = document.querySelector('#sonuc');

// Düğmeye basıldığında sayfanın temasını ve düğmenin basılı durumunu değiştirir.
function changeTheme() {
  const dark = document.body.classList.toggle('dark');
  theme.setAttribute('aria-pressed', String(dark));
  theme.textContent = dark ? 'Koyu tema açık' : 'Koyu tema kapalı';
}

// Satış fiyatı 100 TL iken maliyete göre brüt marjı ve sonucu gösterir.
function updateMargin() {
  const percent = 100 - Number(cost.value);
  let state = 'Kâr';
  if (percent < 0) state = 'Zarar';
  if (percent === 0) state = 'Başabaş';
  margin.textContent = cost.value + ' TL maliyet · %' + percent + ' marj · ' + state;
}

// Gönderimi durdurur, ilk hatalı alana odaklanır ve geçerli mesajı metin olarak gösterir.
function preview(event) {
  event.preventDefault();
  if (!email.value || email.validity.typeMismatch) {
    result.textContent = 'Örnek bir e-posta yaz. Örneğin test@example.org';
    email.focus();
  } else if (!message.value.trim()) {
    result.textContent = 'Önizleme için kısa bir mesaj yaz.';
    message.focus();
  } else {
    result.textContent = 'Mesaj önizlemesi: ' + message.value.trim();
  }
}

theme.addEventListener('click', changeTheme);
cost.addEventListener('input', updateMargin);
form.addEventListener('submit', preview);
updateMargin();

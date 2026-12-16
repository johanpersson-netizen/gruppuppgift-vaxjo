const form = document.querySelector('#kundForm');

form.addEventListener('submit', (event) => {
  event.preventDefault(); // stoppar att sidan laddas om

  const kunder = JSON.parse(localStorage.getItem('kunder')) || [];
  kunder.push({
    id: crypto.randomUUID(), // unikt ID, så samma namn går bra
    namn: form.namn.value,
    telefon: form.telefon.value,
    epost: form.epost.value
  });
  localStorage.setItem('kunder', JSON.stringify(kunder));
  form.reset();
});
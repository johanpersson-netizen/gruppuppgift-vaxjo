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

function visaKunder() {
  const kunder = JSON.parse(localStorage.getItem('kunder')) || [];
  const lista = document.querySelector('#kundLista');
  lista.innerHTML = ''; // töm listan så inget visas dubbelt

  for (const kund of kunder) {
    const li = document.createElement('li');
    li.textContent = `${kund.namn}, ${kund.telefon}, ${kund.epost}`;
    lista.append(li);
  }
}

visaKunder(); // visa sparade kunder när sidan laddas
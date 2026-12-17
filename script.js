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

function visaKundVal() {
  const kunder = JSON.parse(localStorage.getItem('kunder')) || [];
  const val = document.querySelector('#kundVal');
  val.innerHTML = ''; // töm så inget visas dubbelt
  val.add(new Option('Välj kund', ''));

  for (const kund of kunder) {
    val.add(new Option(kund.namn + ', ' + kund.telefon, kund.id));
  }
}

visaKundVal(); // fyll listan när sidan laddas

const bokningForm = document.querySelector('#bokningForm');

bokningForm.addEventListener('submit', (event) => {
  event.preventDefault(); // stoppar att sidan laddas om

  const bokningar = JSON.parse(localStorage.getItem('bokningar')) || [];

  let isBooked = false;

bokningar.forEach(element => {
    if (element.tid === bokningForm.tid.value && element.datum === bokningForm.datum.value && element.frisor === bokningForm.frisor.value) {
        isBooked = true;
        alert('Denna tid är redan bokad.');
    }
});
    if (!isBooked) {
  bokningar.push({
    id: crypto.randomUUID(),
    kundId: bokningForm.kundId.value, // kundens id, inte namnet
    frisor: bokningForm.frisor.value,
    behandling: bokningForm.behandling.value,
    datum: bokningForm.datum.value,
    tid: bokningForm.tid.value
  });
  localStorage.setItem('bokningar', JSON.stringify(bokningar));
  bokningForm.reset();
    }
});

let datum = document.querySelector('#datum');

datum.addEventListener('change', (event) => {

})

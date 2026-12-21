// Priset bestäms här, utifrån behandlingens namn
const priser = { 'Klippning': 350, 'Färgning': 900, 'Permanent': 1200, 'Tvätt & Fön': 100, 'Skäggtrimning': 250, 'Slingor': 800 };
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
  visaKunder(); // visa nya kunden direkt
  visaKundVal();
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
  visaBokningar();
  uppdateraPass(); // nollställ passlistan efter tömt formulär
    }
});

// Gör redan bokade pass oklickbara för vald dag och frisör
function uppdateraPass() {
  const bokningar = JSON.parse(localStorage.getItem('bokningar')) || [];

  for (const option of bokningForm.tid.options) {
    // some() blir true om någon bokning har samma datum, frisör och pass
    option.disabled = bokningar.some((b) =>
      b.datum === bokningForm.datum.value &&
      b.frisor === bokningForm.frisor.value &&
      b.tid === option.value
    );
  }
}

bokningForm.datum.addEventListener('change', uppdateraPass);
bokningForm.frisor.addEventListener('change', uppdateraPass);

// Skapar en rad för en bokning. Används både i "Idag" och i "Bokningar".
function skapaRad(bokning, bokningar, kunder) {
  const kund = kunder.find((k) => k.id === bokning.kundId);
  const li = document.createElement('li');
  // pass 1 = 10:00, pass 2 = 11:00 osv.
  li.textContent = `${bokning.datum} kl ${9 + Number(bokning.tid)}:00, ${kund.namn}, ${bokning.frisor}, ${bokning.behandling} ${priser[bokning.behandling]} kr `;

  const knapp = document.createElement('button');
  knapp.textContent = bokning.betald ? 'Betald' : 'Obetald';
  knapp.className = bokning.betald ? 'betald' : 'obetald'; // grön eller röd i style.css
  knapp.addEventListener('click', () => {
    bokning.betald = !bokning.betald; // flippar mellan betald och obetald
    localStorage.setItem('bokningar', JSON.stringify(bokningar));
    visaBokningar(); // rita om så färg och text uppdateras
  });
  li.append(knapp);
  return li;
}

function visaBokningar() {
  const bokningar = JSON.parse(localStorage.getItem('bokningar')) || [];
  const kunder = JSON.parse(localStorage.getItem('kunder')) || [];
  const lista = document.querySelector('#bokningLista');
  lista.innerHTML = ''; // töm så inget visas dubbelt

  for (const bokning of bokningar) {
    lista.append(skapaRad(bokning, bokningar, kunder));
  }

  const idag = new Date().toLocaleDateString('sv-SE'); // ger formatet ÅÅÅÅ-MM-DD, samma som datumfältet
  const dagens = bokningar.filter((b) => b.datum === idag);
  dagens.sort((a, b) => a.tid - b.tid); // dagens bokningar i tidsordning

  const dagensLista = document.querySelector('#dagensLista');
  dagensLista.innerHTML = '';
  for (const bokning of dagens) {
    dagensLista.append(skapaRad(bokning, bokningar, kunder));
  }

  const betalda = dagens.filter((b) => b.betald);

  let summa = 0;
  for (const b of betalda) {
    summa += priser[b.behandling];
  }

  let total = 0;
  for (const b of dagens) {
    total += priser[b.behandling];
  }

  document.querySelector('#summering').textContent =
    `${dagens.length} bokningar, ${betalda.length} betalda. Inbetalt ${summa} kr av totalt ${total} kr.`;
}

visaBokningar();

// Flikar: visar en sektion i taget
const flikar = document.querySelectorAll('nav button');
const sektioner = document.querySelectorAll('main section');

for (const flik of flikar) {
  flik.addEventListener('click', () => {
    for (const sektion of sektioner) {
      sektion.hidden = sektion.id !== flik.dataset.view; // dölj alla utom den valda
    }
    for (const f of flikar) {
      f.removeAttribute('aria-current');
    }
    flik.setAttribute('aria-current', 'page'); // markerar vald flik
  });
}

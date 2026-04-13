const URL_API = "https://api.exchangerate-api.com/v4/latest/";

const inputJumlah = document.getElementById("jumlah");
const pilihDari = document.getElementById("dari");
const pilihKe = document.getElementById("ke");
const bagianTujuan = document.getElementById("bagianTujuan");

const tombolConvert = document.getElementById("tombolConvert");
const tombolSemua = document.getElementById("tombolSemua");
const tombolProses = document.getElementById("tombolProses");
const tombolTukar = document.getElementById("tombolTukar");

const pesan = document.getElementById("pesan");
const hasilConvert = document.getElementById("hasilConvert");
const hasilSemua = document.getElementById("hasilSemua");
const teksHasil = document.getElementById("teksHasil");
const infoKurs = document.getElementById("infoKurs");
const judulTabel = document.getElementById("judulTabel");
const isiTabel = document.getElementById("isiTabel");
const cariMataUang = document.getElementById("cariMataUang");

let modeSekarang = "convert";
let daftarKode = [];
let simpanDataKurs = {};

const dataMataUang = {
  AED: { nama: "United Arab Emirates Dirham", negara: "ae" },
  AFN: { nama: "Afghan Afghani", negara: "af" },
  ALL: { nama: "Albanian Lek", negara: "al" },
  AMD: { nama: "Armenian Dram", negara: "am" },
  ANG: { nama: "Netherlands Antillean Guilder", negara: "cw" },
  AOA: { nama: "Angolan Kwanza", negara: "ao" },
  ARS: { nama: "Argentine Peso", negara: "ar" },
  AUD: { nama: "Australian Dollar", negara: "au" },
  AWG: { nama: "Aruban Florin", negara: "aw" },
  AZN: { nama: "Azerbaijani Manat", negara: "az" },
  BAM: { nama: "Bosnia-Herzegovina Convertible Mark", negara: "ba" },
  BBD: { nama: "Barbadian Dollar", negara: "bb" },
  BDT: { nama: "Bangladeshi Taka", negara: "bd" },
  BGN: { nama: "Bulgarian Lev", negara: "bg" },
  BHD: { nama: "Bahraini Dinar", negara: "bh" },
  BIF: { nama: "Burundian Franc", negara: "bi" },
  BMD: { nama: "Bermudian Dollar", negara: "bm" },
  BND: { nama: "Brunei Dollar", negara: "bn" },
  BOB: { nama: "Bolivian Boliviano", negara: "bo" },
  BRL: { nama: "Brazilian Real", negara: "br" },
  BSD: { nama: "Bahamian Dollar", negara: "bs" },
  BTN: { nama: "Bhutanese Ngultrum", negara: "bt" },
  BWP: { nama: "Botswanan Pula", negara: "bw" },
  BYN: { nama: "Belarusian Ruble", negara: "by" },
  BZD: { nama: "Belize Dollar", negara: "bz" },
  CAD: { nama: "Canadian Dollar", negara: "ca" },
  CDF: { nama: "Congolese Franc", negara: "cd" },
  CHF: { nama: "Swiss Franc", negara: "ch" },
  CLP: { nama: "Chilean Peso", negara: "cl" },
  CNY: { nama: "Chinese Yuan", negara: "cn" },
  COP: { nama: "Colombian Peso", negara: "co" },
  CRC: { nama: "Costa Rican Colón", negara: "cr" },
  CUP: { nama: "Cuban Peso", negara: "cu" },
  CVE: { nama: "Cape Verdean Escudo", negara: "cv" },
  CZK: { nama: "Czech Koruna", negara: "cz" },
  DJF: { nama: "Djiboutian Franc", negara: "dj" },
  DKK: { nama: "Danish Krone", negara: "dk" },
  DOP: { nama: "Dominican Peso", negara: "do" },
  DZD: { nama: "Algerian Dinar", negara: "dz" },
  EGP: { nama: "Egyptian Pound", negara: "eg" },
  ERN: { nama: "Eritrean Nakfa", negara: "er" },
  ETB: { nama: "Ethiopian Birr", negara: "et" },
  EUR: { nama: "Euro", negara: "eu" },
  FJD: { nama: "Fijian Dollar", negara: "fj" },
  FKP: { nama: "Falkland Islands Pound", negara: "fk" },
  FOK: { nama: "Faroese Króna", negara: "fo" },
  GBP: { nama: "British Pound Sterling", negara: "gb" },
  GEL: { nama: "Georgian Lari", negara: "ge" },
  GGP: { nama: "Guernsey Pound", negara: "gg" },
  GHS: { nama: "Ghanaian Cedi", negara: "gh" },
  GIP: { nama: "Gibraltar Pound", negara: "gi" },
  GMD: { nama: "Gambian Dalasi", negara: "gm" },
  GNF: { nama: "Guinean Franc", negara: "gn" },
  GTQ: { nama: "Guatemalan Quetzal", negara: "gt" },
  GYD: { nama: "Guyanaese Dollar", negara: "gy" },
  HKD: { nama: "Hong Kong Dollar", negara: "hk" },
  HNL: { nama: "Honduran Lempira", negara: "hn" },
  HRK: { nama: "Croatian Kuna", negara: "hr" },
  HTG: { nama: "Haitian Gourde", negara: "ht" },
  HUF: { nama: "Hungarian Forint", negara: "hu" },
  IDR: { nama: "Indonesian Rupiah", negara: "id" },
  ILS: { nama: "Israeli New Shekel", negara: "il" },
  IMP: { nama: "Manx Pound", negara: "im" },
  INR: { nama: "Indian Rupee", negara: "in" },
  IQD: { nama: "Iraqi Dinar", negara: "iq" },
  IRR: { nama: "Iranian Rial", negara: "ir" },
  ISK: { nama: "Icelandic Króna", negara: "is" },
  JEP: { nama: "Jersey Pound", negara: "je" },
  JMD: { nama: "Jamaican Dollar", negara: "jm" },
  JOD: { nama: "Jordanian Dinar", negara: "jo" },
  JPY: { nama: "Japanese Yen", negara: "jp" },
  KES: { nama: "Kenyan Shilling", negara: "ke" },
  KGS: { nama: "Kyrgyzstani Som", negara: "kg" },
  KHR: { nama: "Cambodian Riel", negara: "kh" },
  KID: { nama: "Kiribati Dollar", negara: "ki" },
  KMF: { nama: "Comorian Franc", negara: "km" },
  KRW: { nama: "South Korean Won", negara: "kr" },
  KWD: { nama: "Kuwaiti Dinar", negara: "kw" },
  KYD: { nama: "Cayman Islands Dollar", negara: "ky" },
  KZT: { nama: "Kazakhstani Tenge", negara: "kz" },
  LAK: { nama: "Lao Kip", negara: "la" },
  LBP: { nama: "Lebanese Pound", negara: "lb" },
  LKR: { nama: "Sri Lankan Rupee", negara: "lk" },
  LRD: { nama: "Liberian Dollar", negara: "lr" },
  LSL: { nama: "Lesotho Loti", negara: "ls" },
  LYD: { nama: "Libyan Dinar", negara: "ly" },
  MAD: { nama: "Moroccan Dirham", negara: "ma" },
  MDL: { nama: "Moldovan Leu", negara: "md" },
  MGA: { nama: "Malagasy Ariary", negara: "mg" },
  MKD: { nama: "Macedonian Denar", negara: "mk" },
  MMK: { nama: "Myanmar Kyat", negara: "mm" },
  MNT: { nama: "Mongolian Tögrög", negara: "mn" },
  MOP: { nama: "Macanese Pataca", negara: "mo" },
  MRU: { nama: "Mauritanian Ouguiya", negara: "mr" },
  MUR: { nama: "Mauritian Rupee", negara: "mu" },
  MVR: { nama: "Maldivian Rufiyaa", negara: "mv" },
  MWK: { nama: "Malawian Kwacha", negara: "mw" },
  MXN: { nama: "Mexican Peso", negara: "mx" },
  MYR: { nama: "Malaysian Ringgit", negara: "my" },
  MZN: { nama: "Mozambican Metical", negara: "mz" },
  NAD: { nama: "Namibian Dollar", negara: "na" },
  NGN: { nama: "Nigerian Naira", negara: "ng" },
  NIO: { nama: "Nicaraguan Córdoba", negara: "ni" },
  NOK: { nama: "Norwegian Krone", negara: "no" },
  NPR: { nama: "Nepalese Rupee", negara: "np" },
  NZD: { nama: "New Zealand Dollar", negara: "nz" },
  OMR: { nama: "Omani Rial", negara: "om" },
  PAB: { nama: "Panamanian Balboa", negara: "pa" },
  PEN: { nama: "Peruvian Sol", negara: "pe" },
  PGK: { nama: "Papua New Guinean Kina", negara: "pg" },
  PHP: { nama: "Philippine Peso", negara: "ph" },
  PKR: { nama: "Pakistani Rupee", negara: "pk" },
  PLN: { nama: "Polish Zloty", negara: "pl" },
  PYG: { nama: "Paraguayan Guaraní", negara: "py" },
  QAR: { nama: "Qatari Riyal", negara: "qa" },
  RON: { nama: "Romanian Leu", negara: "ro" },
  RSD: { nama: "Serbian Dinar", negara: "rs" },
  RUB: { nama: "Russian Ruble", negara: "ru" },
  RWF: { nama: "Rwandan Franc", negara: "rw" },
  SAR: { nama: "Saudi Riyal", negara: "sa" },
  SBD: { nama: "Solomon Islands Dollar", negara: "sb" },
  SCR: { nama: "Seychellois Rupee", negara: "sc" },
  SDG: { nama: "Sudanese Pound", negara: "sd" },
  SEK: { nama: "Swedish Krona", negara: "se" },
  SGD: { nama: "Singapore Dollar", negara: "sg" },
  SHP: { nama: "Saint Helena Pound", negara: "sh" },
  SLE: { nama: "Sierra Leonean Leone", negara: "sl" },
  SOS: { nama: "Somali Shilling", negara: "so" },
  SRD: { nama: "Surinamese Dollar", negara: "sr" },
  SSP: { nama: "South Sudanese Pound", negara: "ss" },
  STN: { nama: "São Tomé and Príncipe Dobra", negara: "st" },
  SYP: { nama: "Syrian Pound", negara: "sy" },
  SZL: { nama: "Eswatini Lilangeni", negara: "sz" },
  THB: { nama: "Thai Baht", negara: "th" },
  TJS: { nama: "Tajikistani Somoni", negara: "tj" },
  TMT: { nama: "Turkmenistani Manat", negara: "tm" },
  TND: { nama: "Tunisian Dinar", negara: "tn" },
  TOP: { nama: "Tongan Paʻanga", negara: "to" },
  TRY: { nama: "Turkish Lira", negara: "tr" },
  TTD: { nama: "Trinidad and Tobago Dollar", negara: "tt" },
  TVD: { nama: "Tuvaluan Dollar", negara: "tv" },
  TWD: { nama: "New Taiwan Dollar", negara: "tw" },
  TZS: { nama: "Tanzanian Shilling", negara: "tz" },
  UAH: { nama: "Ukrainian Hryvnia", negara: "ua" },
  UGX: { nama: "Ugandan Shilling", negara: "ug" },
  USD: { nama: "United States Dollar", negara: "us" },
  UYU: { nama: "Uruguayan Peso", negara: "uy" },
  UZS: { nama: "Uzbekistani Soʻm", negara: "uz" },
  VES: { nama: "Venezuelan Bolívar", negara: "ve" },
  VND: { nama: "Vietnamese Dong", negara: "vn" },
  VUV: { nama: "Vanuatu Vatu", negara: "vu" },
  WST: { nama: "Samoan Tala", negara: "ws" },
  XAF: { nama: "Central African CFA Franc", negara: "cm" },
  XCD: { nama: "East Caribbean Dollar", negara: "ag" },
  XCG: { nama: "Caribbean Guilder", negara: "cw" },
  XDR: { nama: "Special Drawing Rights", negara: "un" },
  XOF: { nama: "West African CFA Franc", negara: "sn" },
  XPF: { nama: "CFP Franc", negara: "pf" },
  YER: { nama: "Yemeni Rial", negara: "ye" },
  ZAR: { nama: "South African Rand", negara: "za" },
  ZMW: { nama: "Zambian Kwacha", negara: "zm" },
  ZWL: { nama: "Zimbabwean Dollar", negara: "zw" },
};

function ambilNamaMataUang(kode) {
  return dataMataUang[kode]?.nama || kode;
}

function ambilKodeNegara(kode) {
  return dataMataUang[kode]?.negara || "un";
}

function ambilLinkBendera(kode) {
  return `https://flagcdn.com/w40/${ambilKodeNegara(kode)}.png`;
}

function buatLabelMataUang(kode) {
  return `${kode} - ${ambilNamaMataUang(kode)}`;
}

function buatGambarBendera(kode, teksAlt = "") {
  return `<img class="gambar-bendera" src="${ambilLinkBendera(kode)}" alt="${teksAlt || kode}" onerror="this.style.display='none'">`;
}

function ambilJumlahAman() {
  const isi = inputJumlah.value.trim();

  if (!isi) {
    return 1;
  }

  const angka = Number(isi);

  if (Number.isNaN(angka) || angka <= 0) {
    return 1;
  }

  return angka;
}

function tampilkanPesan(teks) {
  pesan.textContent = teks;
}

function formatAngka(angka) {
  return new Intl.NumberFormat("id-ID", {
    maximumFractionDigits: 6,
  }).format(angka);
}

function isiDropdown(elemenSelect, daftar, nilaiAwal = "") {
  elemenSelect.innerHTML = "";

  daftar.forEach((kode) => {
    const option = document.createElement("option");
    option.value = kode;
    option.textContent = buatLabelMataUang(kode);

    if (kode === nilaiAwal) {
      option.selected = true;
    }

    elemenSelect.appendChild(option);
  });
}

function ubahMode(mode) {
  modeSekarang = mode;

  const sedangConvert = mode === "convert";

  tombolConvert.classList.toggle("aktif", sedangConvert);
  tombolSemua.classList.toggle("aktif", !sedangConvert);

  bagianTujuan.classList.toggle("sembunyi", !sedangConvert);
  tombolTukar.classList.toggle("sembunyi", !sedangConvert);

  hasilConvert.classList.add("sembunyi");
  hasilSemua.classList.add("sembunyi");

  tombolProses.textContent = sedangConvert
    ? "Convert Sekarang"
    : "Lihat Semua Kurs";
  tampilkanPesan(
    sedangConvert ? "Mode konversi aktif." : "Mode lihat semua kurs aktif.",
  );
}

async function ambilDataKurs(mataUangDasar) {
  if (simpanDataKurs[mataUangDasar]) {
    return simpanDataKurs[mataUangDasar];
  }

  const response = await fetch(`${URL_API}${mataUangDasar}`);
  const data = await response.json();

  if (!data.rates) {
    throw new Error("Response API tidak valid");
  }

  simpanDataKurs[mataUangDasar] = data;
  return data;
}

function buatHtmlHasil(jumlah, dari, hasil, ke) {
  return `
    <div class="hasil-inline">
      <span class="hasil-bagian">
        ${buatGambarBendera(dari, dari)}
        <span>${formatAngka(jumlah)} ${dari} (${ambilNamaMataUang(dari)})</span>
      </span>
      <span class="tanda-sama">=</span>
      <span class="hasil-bagian">
        ${buatGambarBendera(ke, ke)}
        <span>${formatAngka(hasil)} ${ke} (${ambilNamaMataUang(ke)})</span>
      </span>
    </div>
  `;
}

function tampilkanTabelSemua(kodeDasar, dataRates, jumlah) {
  isiTabel.innerHTML = "";

  const daftar = Object.entries(dataRates).sort((a, b) =>
    a[0].localeCompare(b[0]),
  );

  daftar.forEach(([kode, nilai]) => {
    const hasil = jumlah * nilai;
    const baris = document.createElement("tr");

    const kolomMataUang = document.createElement("td");
    kolomMataUang.innerHTML = `
      <div class="sel-mata-uang">
        ${buatGambarBendera(kode, kode)}
        <div class="info-mata-uang">
          <span class="kode-mata-uang">${kode}</span>
          <span class="nama-mata-uang">${ambilNamaMataUang(kode)}</span>
        </div>
      </div>
    `;

    const kolomNilai = document.createElement("td");
    kolomNilai.textContent = `${formatAngka(jumlah)} ${kodeDasar} = ${formatAngka(hasil)} ${kode}`;

    baris.appendChild(kolomMataUang);
    baris.appendChild(kolomNilai);
    isiTabel.appendChild(baris);
  });
}

function filterTabel() {
  const kataKunci = cariMataUang.value.trim().toUpperCase();
  const semuaBaris = isiTabel.querySelectorAll("tr");

  semuaBaris.forEach((baris) => {
    const kode =
      baris.querySelector(".kode-mata-uang")?.textContent.toUpperCase() || "";
    const nama =
      baris.querySelector(".nama-mata-uang")?.textContent.toUpperCase() || "";

    baris.style.display =
      kode.includes(kataKunci) || nama.includes(kataKunci) ? "" : "none";
  });
}

function tukarMataUang() {
  const sementara = pilihDari.value;
  pilihDari.value = pilihKe.value;
  pilihKe.value = sementara;
}

async function prosesData() {
  const jumlah = ambilJumlahAman();
  const dari = pilihDari.value;
  const ke = pilihKe.value;

  try {
    tampilkanPesan("Mengambil data kurs...");

    if (modeSekarang === "convert") {
      if (dari === ke) {
        teksHasil.innerHTML = buatHtmlHasil(jumlah, dari, jumlah, ke);
        infoKurs.textContent = `1 ${dari} = 1 ${ke}`;
        hasilConvert.classList.remove("sembunyi");
        hasilSemua.classList.add("sembunyi");
        tampilkanPesan("Konversi berhasil.");
        return;
      }

      const data = await ambilDataKurs(dari);
      const nilaiKurs = data.rates[ke];
      const hasil = jumlah * nilaiKurs;

      teksHasil.innerHTML = buatHtmlHasil(jumlah, dari, hasil, ke);
      infoKurs.textContent = `1 ${dari} (${ambilNamaMataUang(dari)}) = ${formatAngka(nilaiKurs)} ${ke} (${ambilNamaMataUang(ke)})`;

      hasilConvert.classList.remove("sembunyi");
      hasilSemua.classList.add("sembunyi");
      tampilkanPesan("Konversi berhasil ditampilkan.");
    } else {
      const data = await ambilDataKurs(dari);
      tampilkanTabelSemua(dari, data.rates, jumlah);
      judulTabel.textContent = `${formatAngka(jumlah)} ${dari} (${ambilNamaMataUang(dari)}) terhadap semua mata uang`;

      hasilSemua.classList.remove("sembunyi");
      hasilConvert.classList.add("sembunyi");
      tampilkanPesan("Daftar kurs berhasil ditampilkan.");
    }
  } catch (error) {
    console.error(error);
    tampilkanPesan("Terjadi kesalahan saat mengambil data.");
    hasilConvert.classList.add("sembunyi");
    hasilSemua.classList.add("sembunyi");
  }
}

async function mulaiAplikasi() {
  tampilkanPesan("Memuat daftar mata uang...");

  try {
    const response = await fetch(`${URL_API}USD`);
    const data = await response.json();

    if (!data.rates) {
      throw new Error("Data mata uang tidak tersedia");
    }

    daftarKode = Object.keys(data.rates).sort();

    if (!daftarKode.includes("USD")) {
      daftarKode.unshift("USD");
    }

    isiDropdown(pilihDari, daftarKode, "USD");
    isiDropdown(pilihKe, daftarKode, "IDR");

    tampilkanPesan("Daftar mata uang berhasil dimuat.");
  } catch (error) {
    console.error(error);
    tampilkanPesan(
      "Gagal memuat data mata uang. Cek koneksi atau endpoint API.",
    );
  }
}

tombolConvert.addEventListener("click", () => ubahMode("convert"));
tombolSemua.addEventListener("click", () => ubahMode("semua"));
tombolProses.addEventListener("click", prosesData);
tombolTukar.addEventListener("click", tukarMataUang);
cariMataUang.addEventListener("input", filterTabel);

mulaiAplikasi();

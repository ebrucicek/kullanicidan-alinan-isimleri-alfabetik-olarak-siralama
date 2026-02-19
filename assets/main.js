// Kullanıcıdan Alınan İsimleri Alfabetik Olarak Sıralama

let alinanİsimSayisi = Number(prompt("Kaç adet isim girmek istiyorsunuz?"));


function isimListesiOlustur(sayi) {
  let isimler = [];

  for (let i = 1; i <= sayi; i++) {
    let isim = prompt(`${i}. ismi giriniz.`);

    isimler.push(isim);
    console.log(isim);
  }
  return isimler;
}
let isimListesi = isimListesiOlustur(alinanİsimSayisi);

console.log(isimListesi);


function isimleriSirala(liste) {
  return liste.sort((a, b) => a - b);
}
isimleriSirala(isimListesi);



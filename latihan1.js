export const tambah = (a, b) => a + b;

import { tambah } from "./utils.js";
console.log(tambah(2, 3)); // 5

const fetchData = () => {
  return new Promise((resolve) => {
    setTimeout(() => resolve("Data berhasil diambil"), 1000);
  });
};

const getData = async () => {
  const res = await fetchData();
  console.log(res);
};

getData();

class Hewan {
  constructor(nama) {
    this.nama = nama;
  }

  suara() {
    return `${this.nama} bersuara`;
  }
}

class Kucing extends Hewan {
  suara() {
    return `${this.nama} berkata Meong!`;
  }
}

const kucing = new Kucing("Mimi");
console.log(kucing.suara()); // Mimi berkata Meong!

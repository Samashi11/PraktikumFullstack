// rest parameter = menggabungkan semua parameter dalam
// karakter ... dan sifatnya unlimited parameter value
function sum(...numbers) {
  let hasil = 0;

  for (const number of numbers) {
    hasil += number;
  }
  return hasil;
}

console.log(sum(1, 2, 3, 4, 5, 6));

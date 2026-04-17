// contoh object
const user = {
  // name = key
  // informatika = value
  // destructing memisahkan key dari object agar dapat
  // digunakan atau diambil salah satu key saja
  body: {
    name: "Informatika",
    age: 22,
    major: "TI",
  },
};

// console.log(user.name, user["age"]);
const name = user.body.name;
const age = user.body.age;
console.log(name, age);

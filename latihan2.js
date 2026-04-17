// functiion declaration
// setiap fungsi dapat mendeklarasikan parameter
// parameter biasanya digunakan untuk proses input nilai
// function getAge(bod) {

// fungsi expression
// const getAge = function (bod) {

// arrow function
const getAge = (bod) => {
  const year = 2026;
  const age = year - bod;
  // return value untuk fungsi yang mengembalikan nilai proses
  return age;
};


console.log(getAge(1997));
console.log(getAge(2002));

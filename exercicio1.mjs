import { aparelhos } from './banco.mjs';


const android = aparelhos.filter((item) => item.so === 'Android');
const modelos = aparelhos.map((item) => item.modelo);
const comInfra = aparelhos.find((item) => item.sensores.includes('infravermelho'))
const valor = aparelhos.filter((item) => item.preco < 2000);

console.log(android);
console.log("-------------");
console.log(modelos);
console.log("-------------");
console.log(comInfra?.modelo);
console.log("-------------");
console.log(valor);
console.log("-------------");




// const temSensor = aparelhos.filter(item => item.sensores === 'NFC');

// console.log(temSensor);

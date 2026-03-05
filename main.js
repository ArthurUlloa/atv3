let n1 = Number(prompt("digite o primeiro numero: "))
let n2 = Number(prompt("digite o segundo numero: "))
let x
let y
let numerosImpares = []
let soma = 0;

if (n1 > n2){
  x = n1
  y = n2
}
else {
  x = n2
  y = n1
}

for (let i = y; i < x; i++){
  if(i % 2 !== 0){
    numerosImpares.push(i);
    soma += i;
  }
}

console.log(numerosImpares);
console.log(soma);
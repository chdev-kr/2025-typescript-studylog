// 2.1
// 두 숫자를 받아서 그 합을 반환하는 함수
function add(x: number, y: number): number {
  return x + y;
}

// 문자열을 받아서 콘솔에 출력하는 함수
function printMessage(message: string): void {
  console.log(message);
}

// 2.2
function add2(val1: number): number;
function add2(val1: number, val2: number): number;
function add2(val1: number, val2: number, val3: number): number;
function add2(val1: number, val2?: number, val3?: number): number {
  let result = val1;
  if (val2 !== undefined) result += val2;
  if (val3 !== undefined) result += val3;
  return result;
}

// 2.1
// 두 숫자를 받아서 그 합을 반환하는 함수
function add(x: number, y: number): number {
  return x + y;
}

// 문자열을 받아서 콘솔에 출력하는 함수
function printMessage(message: string): void {
  console.log(message);
}

// 2.2
function add2(val1: number): number;
function add2(val1: number, val2: number): number;
function add2(val1: number, val2: number, val3: number): number;
function add2(val1: number, val2?: number, val3?: number): number {
  let result = val1;
  if (val2 !== undefined) result += val2;
  if (val3 !== undefined) result += val3;
  return result;
}

// 2.3
const products = [
  { name: "칫솔", price: 3000 },
  { name: "사과", price: 4000 },
  { name: "배", price: 6000 },
  { name: "바나나", price: 3500 },
];
const minPrice = 3000;

// js
function filterProduct(products, minPrice = 0) {
  return products
    .filter((product) => product.price > minPrice)
    .map((product) => product.name)
    .sort();
}

// ts
function filterProduct2(
  products: { name: string; price: number }[],
  minPrice: number = 0
): string[] {
  return products
    .filter((product) => product.price > minPrice)
    .map((product) => product.name)
    .sort();
}

const filtered = filterProduct(products, minPrice);
const filtered2 = filterProduct2(products, minPrice);
console.log(filtered);
console.log(filtered2);

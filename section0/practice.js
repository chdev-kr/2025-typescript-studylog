//1. 두 숫자를 받아서 그 합을 반환하는 함수
function add(x, y) {
    return x + y;
}
//2. 문자열을 받아서 콘솔에 출력하는 함수
function printMessage(message) {
    console.log(message);
}
function addNumber(x, y, z) {
    if (typeof y === "undefined") {
        return x;
    }
    if (typeof z === "undefined") {
        return x + y;
    }
    else
        return x + y + z;
}
// 2.3 함수와 타입
// 아래 조건을 만족하는 JavaScript 함수, TypeScript 함수를 만들어보세요.
// 함수는 두개의 인자를 받습니다.
// products: 제품 목록 배열 (각 제품은 name과 price 프로퍼티를 가집니다)
// minPrice: 필터링 할 최소 가격, 입력이 없다면 0으로 설정합니다.
// 최종적으로 필터링하고 정렬된 제품의 이름 목록을 반환합니다.
// 완성된 함수를 타입스크립트를 이용해 변경해봅시다.
// 예를 들어 데이터는 아래와 같습니다.
// const products = [];
// function shop(products, minPrice);
var products = [
    { name: "칫솔", price: 3000 },
    { name: "사과", price: 4000 },
    { name: "배", price: 6000 },
    { name: "바나나", price: 3500 },
];
var minPrice = 3000;
// 2단계: JavaScript 버전 (기본값 처리 포함)
function jsFilterProducts(products, minPrice) {
    if (minPrice === void 0) { minPrice = 0; }
    return products
        .filter(function (product) { return product.price >= minPrice; }) // 최소 가격 이상인 제품만 필터링
        .sort(function (a, b) { return a.name.localeCompare(b.name); }) // 이름 순으로 정렬 (오름차순)
        .map(function (item) { return item.name; }); // 이름만 추출
}
// 3단계: TypeScript 버전 (완벽한 타입 안전성!)
function tsFilterProducts(products, // Product 타입 배열
minPrice // 기본값 0 설정
) {
    if (minPrice === void 0) { minPrice = 0; }
    return products
        .filter(function (product) { return product.price >= minPrice; }) // 최소 가격 이상인 제품만 필터링
        .sort(function (a, b) { return a.name.localeCompare(b.name); }) // 이름 순으로 정렬 (오름차순)
        .map(function (product) { return product.name; }); // 이름만 추출
}
// 4단계: 테스트해보기
console.log("=== JavaScript 버전 ===");
var jsResult = jsFilterProducts(products, minPrice);
console.log("결과:", jsResult);
console.log("\n=== TypeScript 버전 ===");
var tsResult = tsFilterProducts(products, minPrice);
console.log("결과:", tsResult);
console.log("\n=== minPrice 없이 테스트 ===");
var noMinPriceResult = tsFilterProducts(products); // minPrice 없이 호출
console.log("결과:", noMinPriceResult);

// //문제 1
// TypeScript에서 let age: number = "25";는 올바른 문법이다.(x)

// 문제 2
// TypeScript에서 변수 선언 시 타입을 명시하지 않으면 자동으로 any 타입이 된다.(x)

// 문제 3
// 인터페이스는 객체의 구조를 정의하는 TypeScript의 기능이다. (o)

// 문제 4
// 유니언 타입 string | number는 문자열 또는 숫자 둘 다 가능한 타입을 의미한다. (o)

// 문제 5: 기본 타입
// 다음 변수들에 적절한 타입을 지정해보세요.
let studentName: string = "김철수";
let studentAge: number = 20;
let isGraduated: boolean = false;
let scores: number[] = [90, 85, 92];

// 문제 6: 함수 타입
// 두 숫자를 더해서 반환하는 함수의 타입을 정의해보세요.
// // 함수 타입을 정의하세요
function addNumbers(a: number, b: number): number {
  return a + b;
}

// 문제 7: 객체 타입
// 다음 객체에 적절한 타입을 지정해보세요.
// // 타입을 지정하세요
interface Book {
  title: string;
  author: string;
  pages: number;
  isAvailable: boolean;
}

let book: Book = {
  title: "TypeScript 입문",
  author: "홍길동",
  pages: 300,
  isAvailable: true,
};

// 문제 8: 유니언 타입
// ID가 숫자 또는 문자열일 수 있는 변수를 선언해보세요.
// // 유니언 타입을 사용하여 변수를 선언하세요
let userId: number | string = 100;

// 문제9: 함수의 오버로딩
// 다음 코드를 분석하고 물음에 답하세요.
// function process(input: string): string;
// function process(input: number): number;
// function process(input: string | number): string | number {
//   if (typeof input === 'string') {
//     return input.toUpperCase();
//   }
//   return input * 2;
// }

// const result1 = process("hello");
// const result2 = process(10);

// (1) result1과 result2의 타입은 각각 무엇인가요? string, number
// (2) 만약 세 번째 함수 시그니처(실제 구현부)만 남기고 위의 두 선언을 삭제하면, result1의 타입은 어떻게 변하나요? 그리고 그 이유는? string | number, 이유: 오버로딩이 없으므로 유니언 타입으로 추론

// 문제 10: 인터페이스 정의
// 사용자 정보를 나타내는 인터페이스를 정의해보세요.
// // User 인터페이스를 정의하세요 (name: 문자열, email: 문자열, age: 숫자)
interface User {
  name: string;
  email: string;
  age: number;
}

let user2: User = {
  name: "이영희",
  email: "lee@email.com",
  age: 25,
};

// 문제 11: 종합 문제
// 다음 요구사항에 맞는 함수를 작성해보세요:
// 함수명: getInfo
// 매개변수: name (문자열), age (숫자), isStudent (불리언, 선택적)
// 반환값: {name: string, age: number, status: string} 형태의 객체
// status는 isStudent가 true면 "학생", false나 없으면 "일반"

// type을 사용해서 반환 타입을 정의
type PersonInfo = {
  name: string;
  age: number;
  status: string;
};

function getInfo(name: string, age: number, isStudent?: boolean): PersonInfo {
  const status = isStudent ? "학생" : "일반";
  return { name, age, status };
}

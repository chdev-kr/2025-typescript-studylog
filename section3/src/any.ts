// any 타입

function anyExam() {
  let unknownVar: unknown;
  let anyVar: any;
  let undefinedVar: undefined;
  let neverVar: never;

  anyVar = unknownVar;

  undefinedVar = anyVar;

  // any 형식은 never 형식에 할당할 수 없습니다.
  // neverVar = anyVar;
}

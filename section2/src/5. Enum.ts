// enum 타입
// 여러가지 값들에 각각 이름을 부여해 열거해두고 사용하는 타입
enum Role {
  ADMIN, // 0
  USER = 10,
  GUEST, //11
  // =====
  // ADMIN = 10, // 원하는 숫자부터 할당 가능
  // USER,
  // GUEST,
  // =====
  // ADMIN,
  // USER,
  // GUEST,
  // ====
  // ADMIN = 0, // <--0
  // USER = 1,
  // GUEST = 2,
}

enum Language {
  korean = "ko",
  english = "en",
}

const user1 = {
  name: "박은빈",
  role: Role.ADMIN,
  language: Language.korean,
};

const user2 = {
  name: "홍길동",
  // role: 1, // 1 일반 유저
  role: Role.USER,
};

const user3 = {
  name: "아무개",
  role: 2, //2 게스트
};

console.log(user1, user2, user3);

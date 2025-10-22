// 타입 별칭
type User = {
  id: number;
  name: string;
  nickname: string;
  birth: string;
  bio: string;
  location: string;
};

function func() {
  type User = {};
}

let user: User = {
  id: 1,
  name: "이정환",
  nickname: "winterllod",
  birth: "1997.11.11",
  bio: "안녕하세요",
  location: "부천시",
};

// 인덱스 시그니처(초거대 글로벌 서비스라면 훨씬 유용)
type CountryCodes = {
  [key: string]: string;
};

let countryCodes: CountryCodes = {
  Korea: "ko",
  UnitedState: "us",
  UnitedKingdom: "uk",
};

type CountryNumberCodes = {
  [key: string]: number;
  //Korea: string으로 바꾸면 인덱스 시그니처의 value와 타입이 일치하지 않아서 오류 발생
  Korea: number;
};

// {}안에 아무것도 안 쓰면 규칙을 위반하는 프로퍼티가 아예 없으니까 경고가 안 뜸
let countryNumberCodes: CountryNumberCodes = {
  Korea: 410,
};

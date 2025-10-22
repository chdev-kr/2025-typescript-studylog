// object
let user: {
  id?: number;
  name: string;
} = {
  id: 1,
  name: "김김김",
};

user.id;

let dog: {
  name: string;
  color: string;
} = {
  name: "돌돌이",
  color: "red",
};

user = {
  name: "홍길동",
};

let config: {
  readonly apiKey: string;
} = {
  apiKey: "MY API KEY",
};

// config.apiKey = "hacked";

function formatUser(name: string, age?: number): { name: string, age?: number}{
  return { name, age }
}

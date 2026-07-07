export interface User {
  id: number;
  name: string;
  age: number;
  height: number;
}

export interface CreateUserInput {
  name: string;
  age: number;
  height: number;
}

export interface UpdateUserInput {
  name: string;
  age: number;
  height: number;
}

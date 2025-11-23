export interface User {
  id: number;
  name: string;
  email: string;
}

export interface ApiResponse {
  success: boolean;
  user: User;
}

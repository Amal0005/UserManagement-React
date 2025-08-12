export interface User {
  id?: string;
  name: string;
  email: string;
  phone: string;
  password: string;
  confirmPassword?: string;
  role: string;
  isAdmin: boolean;
  accessToken?: string;
  refreshToken?: string;
}

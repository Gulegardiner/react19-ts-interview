export interface ApiResponse<T> {
  code: number;
  data: T;
  msg?: string;
}

export interface ApiErrorPayload {
  code?: number;
  msg: string;
}

export interface ITokenDetail {
  token: string;
  expires_at: Date;
}

export interface IAuthTokens {
  access: ITokenDetail;
  refresh: ITokenDetail;
}

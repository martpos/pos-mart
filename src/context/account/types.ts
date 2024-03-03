export interface AccountType {
  account?: {
    id?: string;
    name?: string;
    last_name?: string;
    username?: string;
    image?: {
      url?: string;
      id?: string;
    };
    person?: string;
    email?: string;
    country?: string;
    status?: boolean;
    suscription?: string;
    subscription_code?: number;
    auth?: {
      id?: string;
      account?: string;
    };
    private?: boolean;
    createdAt?: string;
    updatedAt?: string;
  };
  status?: number;
  message?: string;
}

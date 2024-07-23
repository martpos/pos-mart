import auth from './auth.instance';

export const validateExchangeTokenService = async (
  exchange_token: string,
  mart_client_id: string,
  mart_secret_key: string,
  account_mid: string,
  scope: string,
) => {
  try {
    const res = await auth.get('/internal-app/validate-exchange-token', {
      baseURL: `${process.env.MART_SERVER_AUTH}/authorize`,
      headers: {
        exchange_token: exchange_token,
        mart_client_id: mart_client_id,
        mart_secret_key: mart_secret_key,
        account_mid: account_mid,
        scope: scope,
      },
    });

    return res.data;
  } catch (error: any) {
    return error.response.data;
  }
};

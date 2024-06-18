import cashRegister from './cash-register.instance';
import { setTokenInterceptor } from '@/interceptors';
import { handleAuthErrors } from '@/interceptors/handle-auth-errors';

cashRegister.interceptors.request.use(setTokenInterceptor);
cashRegister.interceptors.response.use((response) => response, handleAuthErrors);

export const getCashRegistersService = async () => {
  try {
    const res = await cashRegister.get('/');
    console.log(res.data);
    return res.data;
  } catch (error: any) {
    console.log(error.response.data);
    return error.response.data;
  }
};

export const createCashRegistersService = async () => {
  try {
    const res = await cashRegister.post('/', {
      name: 'Cash',
    });
    console.log(res.data);
    return res.data;
  } catch (error: any) {
    console.log(error.response.data);
    return error.response.data;
  }
};

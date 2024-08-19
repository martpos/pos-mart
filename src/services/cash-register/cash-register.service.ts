import cashRegister from './cash-register.instance';
import { setTokenInterceptor } from '@/interceptors';
import { handleAuthErrors } from '@/interceptors/handle-auth-errors';

cashRegister.interceptors.request.use(setTokenInterceptor);
cashRegister.interceptors.response.use((response) => response, handleAuthErrors);

export const getCashRegistersService = async () => {
  try {
    const res = await cashRegister.get('/');
    return res.data;
  } catch (error: any) {
    console.log(error.response.data);
    return error.response.data;
  }
};

export const getACashRegisterService = async (uuid: string) => {
  try {
    const res = await cashRegister.get(`/${uuid}`);
    return res.data;
  } catch (error: any) {
    if (error.response && error.response.data && error.response.data.message) {
      throw new Error(error.response.data.message, {
        cause: error.response.data,
      });
    } else {
      throw new Error('An unexpected error occurred');
    }
  }
};

export const UpdateCashRegisterService = async (uuid: string, name: string) => {
  try {
    const res = await cashRegister.put(`/${uuid}`, { name });
    return res.data;
  } catch (error: any) {
    return error.response.data;
  }
};

export const createCashRegistersService = async (name: string) => {
  try {
    const res = await cashRegister.post('/', {
      name: name,
    });
    return res.data;
  } catch (error: any) {
    console.log(error.response?.data);
    return error.response.data;
  }
};

import cashRegister from './cash-register.instance';
import { setTokenInterceptor } from '@/interceptors';
import { handleAuthErrors } from '@/interceptors/handle-auth-errors';

cashRegister.interceptors.request.use(setTokenInterceptor);
cashRegister.interceptors.response.use((response) => response, handleAuthErrors);

import { AxiosAuthorizeTokenInterceptor } from '@/interceptors/axios-authorize-token.interceptor';
import { instanceGateway } from './instances';

AxiosAuthorizeTokenInterceptor(instanceGateway);

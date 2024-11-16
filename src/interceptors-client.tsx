'use client';

import { AxiosAuthorizeTokenInterceptorClient } from './interceptors';
import { instanceGateway } from './services';

export function InterceptorsClient() {
  AxiosAuthorizeTokenInterceptorClient(instanceGateway);
  return null;
}

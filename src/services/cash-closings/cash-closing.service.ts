import { handleAuthErrors, setTokenInterceptor } from '@/interceptors';
import cashClosing from './cash-closing.instance';
import { cache } from 'react';

cashClosing.interceptors.response.use((response) => response, handleAuthErrors);
cashClosing.interceptors.request.use(setTokenInterceptor);

export const getCashClosingsByRegister = async (cash_register_m_id: string) => {
  try {
    const res = await cashClosing.get(`/byRegister/${cash_register_m_id}`);
    return res.data;
  } catch (error: any) {
    return error.response.data;
  }
};

export const getCashClosingById = async (cash_register_m_id: string) => {
  try {
    const res = await cashClosing.get(`/byId/${cash_register_m_id}`);
    return res.data;
  } catch (error: any) {
    return error.response.data;
  }
};

export const getOpenCashRegister = cache(async (cash_register_m_id: string) => {
  try {
    const res = await cashClosing.get(`/openCashRegister/${cash_register_m_id}`);
    return res.data;
  } catch (error: any) {
    return error.response.data;
  }
});

export const openCashRegister = async (cash_register_m_id: string) => {
  try {
    const res = await cashClosing.post(`/open`, {
      cash_register_m_id,
    });
    return res.data;
  } catch (error: any) {
    return error.response.data;
  }
};

export const closeCashClosing = async (cash_register_m_id: string) => {
  try {
    const res = await cashClosing.put(`/close/${cash_register_m_id}`);
    return res.data;
  } catch (error: any) {
    return error.response.data;
  }
};

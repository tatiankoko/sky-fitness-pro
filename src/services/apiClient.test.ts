import { AxiosError, AxiosHeaders } from 'axios';
import type { AxiosAdapter, AxiosResponse } from 'axios';
import apiClient, { setupApiInterceptors } from './apiClient';
import { setLogout } from '@/store/features/authSlice';
import { makeStore } from '@/store/store';

const errorAdapter =
  (status: number, data: unknown): AxiosAdapter =>
  (config) => {
    const response: AxiosResponse = {
      data,
      status,
      statusText: 'Error',
      headers: new AxiosHeaders(),
      config,
    };

    return Promise.reject(
      new AxiosError('Error', 'ERR_BAD_REQUEST', config, undefined, response),
    );
  };

const unauthorizedAdapter = errorAdapter(401, {});

describe('apiClient response interceptor', () => {
  it('logs out for unauthorized authenticated requests', async () => {
    const store = makeStore();
    const dispatch = jest.spyOn(store, 'dispatch');
    setupApiInterceptors(store.dispatch);

    await expect(
      apiClient.get('/private', {
        headers: { Authorization: 'Bearer expired-token' },
        adapter: unauthorizedAdapter,
      }),
    ).rejects.toMatchObject({ response: { status: 401 } });

    expect(dispatch).toHaveBeenCalledWith(setLogout());
  });

  it('does not log out for unauthorized unauthenticated requests', async () => {
    const store = makeStore();
    const dispatch = jest.spyOn(store, 'dispatch');
    setupApiInterceptors(store.dispatch);

    await expect(
      apiClient.get('/public', { adapter: unauthorizedAdapter }),
    ).rejects.toMatchObject({ response: { status: 401 } });

    expect(dispatch).not.toHaveBeenCalled();
  });

  it('logs out for 400 «Невалидный токен» on authenticated requests', async () => {
    const store = makeStore();
    const dispatch = jest.spyOn(store, 'dispatch');
    setupApiInterceptors(store.dispatch);

    await expect(
      apiClient.get('/users/me', {
        headers: { Authorization: 'Bearer expired-token' },
        adapter: errorAdapter(400, { message: 'Невалидный токен' }),
      }),
    ).rejects.toMatchObject({ response: { status: 400 } });

    expect(dispatch).toHaveBeenCalledWith(setLogout());
  });

  it('does not log out for other 400 errors', async () => {
    const store = makeStore();
    const dispatch = jest.spyOn(store, 'dispatch');
    setupApiInterceptors(store.dispatch);

    await expect(
      apiClient.post('/users/me/courses', undefined, {
        headers: { Authorization: 'Bearer expired-token' },
        adapter: errorAdapter(400, { error: 'Неверный content-type' }),
      }),
    ).rejects.toMatchObject({ response: { status: 400 } });

    expect(dispatch).not.toHaveBeenCalled();
  });
});

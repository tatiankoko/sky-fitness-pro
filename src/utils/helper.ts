import { AxiosError } from 'axios';

export function getDurationInDaysPanel(durationInDays: number) {
  return `${durationInDays} дней`;
}

export function getDailyDurationInMinutesPanel(from: number, to: number) {
  return `${from}-${to} мин/день`;
}

export function capitalize(str: string): string {
  if (!str) return str;
  const lower = str.toLowerCase();
  return lower.charAt(0).toUpperCase() + lower.slice(1);
}

export const splitUsername = (email: string): string => {
  return capitalize(email.split('@')[0] || email);
};

export function getValidReturnTo(
  returnTo: string | string[] | undefined,
): string | undefined {
  return typeof returnTo === 'string' &&
    (returnTo === '/main' || /^\/main\/course\/[^/]+$/.test(returnTo))
    ? returnTo
    : undefined;
}

export const isInvalidToken = (error: unknown): boolean => {
  if (!(error instanceof AxiosError) || !error.response) return false;

  const { status, data } = error.response;

  return (
    status === 401 || (status === 400 && data?.message === 'Невалидный токен')
  );
};

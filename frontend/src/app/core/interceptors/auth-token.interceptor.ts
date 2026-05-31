import { HttpInterceptorFn } from '@angular/common/http';

import { AUTH_TOKEN_KEY } from '../../services/auth';

export const authTokenInterceptor: HttpInterceptorFn = (request, next) => {
  const token = window.sessionStorage.getItem(AUTH_TOKEN_KEY);

  if (!token) {
    return next(request);
  }

  return next(
    request.clone({
      setHeaders: {
        Authorization: `Bearer ${token}`,
      },
    })
  );
};

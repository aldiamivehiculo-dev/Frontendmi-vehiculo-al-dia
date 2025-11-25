import { Injectable } from '@angular/core';
import { HttpInterceptor, HttpRequest, HttpHandler, HttpEvent } from '@angular/common/http';
import { Observable, from } from 'rxjs';
import { switchMap } from 'rxjs/operators';
import { Storage } from '@ionic/storage-angular';

@Injectable()
export class AuthInterceptor implements HttpInterceptor {

  constructor(private storage: Storage) {
    this.storage.create();
  }

  intercept(req: HttpRequest<any>, next: HttpHandler): Observable<HttpEvent<any>> {

    //LOGIN
    if (req.url.includes('/api/usuarios/login/')) {
      return next.handle(req);
    }

    // REFRESH
    if (req.url.includes('/api/token/refresh/')) {
      return next.handle(req);
    }

    return from(this.storage.get('access')).pipe(
      switchMap(token => {

        if (token) {
          req = req.clone({
            setHeaders: {
              Authorization: `Bearer ${token}`
              // NO AGREGAR Content-Type AQUÍ
            }
          });
        }

        return next.handle(req);
      })
    );
  }
}

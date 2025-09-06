import { Routes } from '@angular/router';
import { AccessDenied } from './accessdenied';
import { Login } from './login';
import { Error } from './error';
import { ActualizarPassword } from './actualizar-password';

export default [
    { path: 'access', component: AccessDenied },
    { path: 'error', component: Error },
    { path: 'login', component: Login },
    { path: 'actualizar-password', component: ActualizarPassword },
] as Routes;

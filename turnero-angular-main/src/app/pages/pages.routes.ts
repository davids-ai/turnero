import { Routes } from '@angular/router';
import { AuthGuard } from '../core/guards/auth.guard';
// Eliminadas importaciones de aboutus, help y contactus
import { Empty } from './empty/empty';
import { Notfound } from './notfound/notfound';

export default [
    { path: 'monitor', loadComponent: () => import('./monitor/monitor.component').then(m => m.MonitorComponent), data: { breadcrumb: 'Monitor' } },
    { path: 'dashboard', loadComponent: () => import('./dashboard/bankingdashboard').then(m => m.BankingDashboard), canActivate: [AuthGuard], data: { breadcrumb: 'Dashboard' } },
    { path: 'turnos/turnos-crud', loadComponent: () => import('./turnos/turnos-crud/turnos-crud.component').then(m => m.TurnosCrudComponent), canActivate: [AuthGuard], data: { breadcrumb: 'Turnos CRUD' } },
    { path: 'usuarios/listar_usuario', loadComponent: () => import('./usuarios/listar_usuario/listar-usuario').then(m => m.ListarUsuario), canActivate: [AuthGuard], data: { breadcrumb: 'Listar Usuarios' } },
    { path: 'usuarios/agregar-usuario', loadComponent: () => import('./usuarios/agregar-usuario/agregar-usuario').then(m => m.AgregarUsuario), canActivate: [AuthGuard], data: { breadcrumb: 'Agregar Usuario' } },
    { path: 'login', loadComponent: () => import('./auth/login').then(m => m.Login), data: { breadcrumb: 'Login' } },
    { path: 'register', loadComponent: () => import('./usermanagement/usercreate').then(m => m.UserCreate), data: { breadcrumb: 'Register' } },
    { path: 'auth/actualizar-password', loadComponent: () => import('./auth/actualizar-password').then(m => m.ActualizarPassword), data: { breadcrumb: 'Actualizar contraseña' } },
    // Eliminadas rutas de aboutus, contactus y help
    { path: 'empty', component: Empty },
    { path: '**', component: Notfound }
] as Routes;

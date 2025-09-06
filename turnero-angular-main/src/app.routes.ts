import { Routes } from '@angular/router';
import { AuthGuard } from '@/core/guards/auth.guard';
import { AppLayout } from '@/layout/components/app.layout';


export const appRoutes: Routes = [
    {
        path: '',
        redirectTo: 'login',
        pathMatch: 'full'
    },
    {
        path: 'monitor',
    loadComponent: () => import('./app/pages/monitor/monitor.component').then((c) => c.MonitorComponent),
        data: { breadcrumb: 'Monitor' }
    },
    {
        path: 'login',
        loadComponent: () => import('@/pages/auth/login').then((c) => c.Login),
        data: { breadcrumb: 'Login' }
    },
    {
        path: 'auth/actualizar-password',
        loadComponent: () => import('@/pages/auth/actualizar-password').then((c) => c.ActualizarPassword),
        data: { breadcrumb: 'Actualizar contraseña' }
    },
    {
        path: '',
        component: AppLayout,
        children: [
            {
                path: 'dashboard',
                loadComponent: () => import('@/pages/dashboard/bankingdashboard').then((c) => c.BankingDashboard),
                canActivate: [AuthGuard],
                data: { breadcrumb: 'Dashboard' }
            },
            {
                path: 'turnos/turnos-crud',
                loadComponent: () => import('@/pages/turnos/turnos-crud/turnos-crud.component').then((c) => c.TurnosCrudComponent),
                canActivate: [AuthGuard],
                data: { breadcrumb: 'Turnos CRUD' }
            },
            {
                path: 'usuarios/listar_usuario',
                loadComponent: () => import('@/pages/usuarios/listar_usuario/listar-usuario').then((c) => c.ListarUsuario),
                canActivate: [AuthGuard],
                data: { breadcrumb: 'Listar Usuarios' }
            },
            {
                path: 'usuarios/agregar-usuario',
                loadComponent: () => import('@/pages/usuarios/agregar-usuario/agregar-usuario').then((c) => c.AgregarUsuario),
                canActivate: [AuthGuard],
                data: { breadcrumb: 'Agregar Usuario' }
            },
            {
                path: 'empty',
                loadComponent: () => import('@/pages/empty/empty').then((c) => c.Empty),
                data: { breadcrumb: 'Empty' }
            },
            {
                path: '**',
                loadComponent: () => import('@/pages/notfound/notfound').then((c) => c.Notfound)
            }
        ]
    },
    {
        path: 'auth',
        loadChildren: () => import('@/pages/auth/auth.routes')
    },
    { path: '**', redirectTo: '/login' }
];

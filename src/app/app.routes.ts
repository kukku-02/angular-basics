import { Routes } from '@angular/router';
import { LandingPage } from './pages/landing-page/landing-page';
import { Login } from './pages/login/login';
import { Register } from './pages/register/register';
import { DashboardPage } from './pages/dashboard-page/dashboard-page';
import { PnfPage } from './pages/pnf-page/pnf-page';

export const routes: Routes = [
    {
        path:'',component:LandingPage
    },
    {
        path:'login',component:Login
    },
    {
        path:'register',component:Register
    },
    {
        path:'dashboard',component:DashboardPage
    },
    {
        path:'**',component:PnfPage
    }
];

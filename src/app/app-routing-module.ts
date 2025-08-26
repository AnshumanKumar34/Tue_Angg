import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { Home } from './components/home/home';
import { Login } from './components/login/login';
import { Register } from './components/register/register';
import { AdminDashboard} from './components/admin-dashboard/admin-dashboard';
import { StudentDashboard } from './components/student-dashboard/student-dashboard';
import { AuthGuard } from './guards/auth-guard';
import { AdminGuard } from './guards/admin-guard';

const routes: Routes = [
  { path: '', component: Home },
  { path: 'login', component: Login },
  { path: 'register', component: Register }, // standalone component
  { 
    path: 'admin-dashboard', 
    component: AdminDashboard, 
    canActivate: [AuthGuard, AdminGuard] 
  },
  { 
    path: 'student-dashboard', 
    component: StudentDashboard, 
    canActivate: [AuthGuard] 
  },
  { path: '', component: Home },
  { path: '**', redirectTo: '' }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }

import { Routes } from '@angular/router';
import { Home } from './components/home/home';
import { Login } from './components/login/login';
import { Register} from './components/register/register';
import { StudentDashboard } from './components/student-dashboard/student-dashboard';
import { AdminDashboard } from './components/admin-dashboard/admin-dashboard';
import { StudentEditForm } from './components/student-edit-form/student-edit-form';
import { AdminEditFormComponent } from './components/admin-edit-form/admin-edit-form';

export const routes: Routes = [
  { path: '', component: Home }, 
  { path: 'login', component: Login },
  { path: 'register', component: Register },
  { path: 'student-dashboard', component: StudentDashboard }, 
  { path: 'admin-dashboard', component: AdminDashboard }, 
  { path: 'student-edit-form', component:  StudentEditForm }, 
  { path: 'admin-edit-form', component:  AdminEditFormComponent }, 
  { path: '**', redirectTo: '' }
];
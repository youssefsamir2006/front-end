import { Routes } from '@angular/router';
import { HomeComponent } from './components/home/home.component';
import { CarsListComponent } from './components/cars-list/cars-list.component';
import { LoginComponent } from './components/auth/login/login.component';
import { SignupComponent } from './components/auth/signup/signup.component';
import { SellCarComponent } from './components/sell-car/sell-car.component';
import { MyCarsComponent } from './components/my-cars/my-cars.component';
import { authGuard } from './guards/auth.guard';
import { adminGuard } from './guards/admin.guard';
import { AdminComponent } from './components/admin/admin.component';
import { UserListComponent } from './components/admin/user-list/user-list.component';

export const routes: Routes = [
  { path: '', component: HomeComponent },
  { path: 'cars', component: CarsListComponent },
  { path: 'sell-car', component: SellCarComponent, canActivate: [authGuard] },
  { path: 'my-cars', component: MyCarsComponent, canActivate: [authGuard] },
  { path: 'edit-car/:id', loadComponent: () => import('./components/edit-car/edit-car.component').then(m => m.EditCarComponent), canActivate: [authGuard] },
  {
    path: 'admin',
    component: AdminComponent,
    canActivate: [adminGuard],
    children: [
      { path: '', redirectTo: 'users', pathMatch: 'full' },
      { path: 'users', component: UserListComponent },
    ]
  },
  { path: 'login', component: LoginComponent },
  { path: 'signup', component: SignupComponent },
  // We can add a wildcard route for 404 pages later if needed
  // { path: '**', component: PageNotFoundComponent },
];

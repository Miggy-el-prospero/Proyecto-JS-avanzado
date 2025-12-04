import { Routes } from '@angular/router';
import { AppComponent } from './app.component';
import { ProductosComponent } from './components/pages/productos/productos.component';
import { HomeComponent } from './components/pages/home/home.component';

export const routes: Routes = [
  { path: '', component: HomeComponent },
  { path: 'productos', component: ProductosComponent },
];

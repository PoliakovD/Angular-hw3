import { Routes } from '@angular/router';
import { ProductListComponent } from '../components/product-list/product-list';
import { ProductFormComponent} from '../components/product-form/product-form';

export const routes: Routes = [
  { path: '', redirectTo: 'products', pathMatch: 'full' },
  { path: 'products', component: ProductListComponent },
  { path: 'products/:id', component: ProductFormComponent }
];

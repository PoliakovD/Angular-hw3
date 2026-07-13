import {Injectable, inject} from '@angular/core';
import {HttpClient} from '@angular/common/http';
import {Product} from '../models/product.model';
import {Category} from '../models/category.model';

@Injectable({providedIn: 'root'})
export class ProductService {
  private http = inject(HttpClient);
  private url = 'http://localhost:3000/products';

  getAll() {
    return this.http.get<Product[]>(this.url);
  }

  getById(id: string) {
    return this.http.get<Product>(`${this.url}/${id}`);
  }

  create(p: Product) {
    return this.http.post<Product>(this.url, p);
  }

  update(id: string, p: Product) {
    return this.http.put<Product>(`${this.url}/${id}`, p);
  }

  delete(id: number) {
    return this.http.delete(`${this.url}/${id}`);
  }

  getCategories() {
    return this.http.get<Category[]>('http://localhost:3000/categories');
  }
}

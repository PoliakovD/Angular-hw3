import { Component, OnInit, inject, signal, computed, WritableSignal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { ProductService } from '../../services/product.service';
import { Product } from '../../models/product.model';

@Component({
  selector: 'app-product-list',
  standalone: true,
  imports: [RouterLink, FormsModule],
  templateUrl: './product-list.html',
  styleUrls: ['./product-list.css']
})
export class ProductListComponent implements OnInit {
  private service = inject(ProductService);


  products: WritableSignal<Product[]> = signal<Product[]>([]);
  search = signal('');

  filtered = computed(() => {
    const term = this.search().toLowerCase().trim();

    return this.products().filter(p => {
      if (!p || !p.name) return false;
      return p.name.toLowerCase().includes(term);
    });
  });

  ngOnInit() {
    this.load();
  }

  load() {
    this.service.getAll().subscribe({
      next: (data) => {
        this.products.set(data);

        console.log('Данные успешно загружены в сигнал:', this.products());
      },
      error: (err) => console.error('Ошибка загрузки:', err)
    });
  }

  remove(id: number) {
    this.service.delete(id).subscribe(() => this.load());
  }
}

import {Component, OnInit, inject} from '@angular/core';
import {ReactiveFormsModule, FormBuilder, Validators} from '@angular/forms';
import {ActivatedRoute, Router} from '@angular/router';
import {ProductService} from '../../services/product.service';
import {Category} from '../../models/category.model';

@Component({
  selector: 'app-product-form',
  standalone: true,
  imports: [ReactiveFormsModule],
  templateUrl: './product-form.html',
  styleUrls: ['./product-form.css']
})
export class ProductFormComponent implements OnInit {
  private fb = inject(FormBuilder);
  private service = inject(ProductService);
  private route = inject(ActivatedRoute);
  private router = inject(Router);

  categories: Category[] = new Array<Category>();
  editId: string | null = null;
  errorMsg = '';

  productForm = this.fb.group({
    name: ['', [Validators.required, Validators.minLength(3)]],
    price: ['', [Validators.required, Validators.pattern('^[0-9]+$')]],
    category: [''],
    inStock: [false]
  });

  ngOnInit() {
    this.service.getCategories().subscribe(c => this.categories = c);

    const idParam = this.route.snapshot.paramMap.get('id');
    if (idParam && idParam !== 'new') {
      this.editId = idParam;
      this.service.getById(this.editId).subscribe(p =>
        this.productForm.patchValue(
          {
            name: p.name,
            price: p.price + '',
            category: p.category,
            inStock: p.inStock
          }),);
    }
  }

  onSubmit() {
    if (this.productForm.invalid) {
      this.productForm.markAllAsTouched();
      return;
    }
    const value = this.productForm.value as any;
    const req = this.editId
      ? this.service.update(this.editId, value)
      : this.service.create(value);

    req.subscribe({
      next: () => this.router.navigate(['/products']),
      error: () => this.errorMsg = 'Ошибка сохранения. Проверьте сервер.'
    });
  }
}

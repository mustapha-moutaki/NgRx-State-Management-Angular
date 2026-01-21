import { Component, inject, OnInit } from '@angular/core';
import { Store } from '@ngrx/store';
import * as ProductActions from '../../store/products/product.actions';
import * as ProductSelectors from '../../store/products/product.selectors';

@Component({
  selector: 'app-products',
  standalone: true,
  template: `
    <div *ngIf="loading$ | async">Loading...</div>

    <div *ngFor="let product of products$ | async">
      <strong>{{ product.name }}</strong>
      <div *ngIf="product.data">
        Color: {{ product.data.color }} |
        Capacity: {{ product.data.capacity }}
      </div>
    </div>
  `
})
export class ProductComponent implements OnInit {

  private store = inject(Store);

  products$ = this.store.select(ProductSelectors.selectAllProducts);
  loading$ = this.store.select(ProductSelectors.selectProductsLoading);

  ngOnInit(): void {
    this.store.dispatch(ProductActions.loadProducts());
  }
}

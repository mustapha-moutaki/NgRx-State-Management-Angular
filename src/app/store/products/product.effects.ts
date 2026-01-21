import { inject, Injectable } from '@angular/core';
import { Actions, createEffect, ofType } from '@ngrx/effects';
import { ProductApi } from '../../api/product.api'
import * as ProductActions from './product.actions';
import { catchError, map, mergeMap, of } from 'rxjs';

@Injectable()
export class ProductEffects {
  private actions$ = inject(Actions);
  private productApi = inject(ProductApi);

  loadProducts$ = createEffect(() =>
    this.actions$.pipe(
      ofType(ProductActions.loadProducts),
      mergeMap(() =>
        this.productApi.getAll().pipe(
          map(products =>
            ProductActions.loadProductsSuccess({ products })
          ),
          catchError(() =>
            of(ProductActions.loadProductsFailure({ error: 'Failed to load products' }))
          )
        )
      )
    )
  );
}

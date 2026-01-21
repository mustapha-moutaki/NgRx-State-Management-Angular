import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { Product } from '../core/models/product.model';

@Injectable({ providedIn: 'root' })
export class ProductApi {
  private readonly http = inject(HttpClient);
  private readonly url = 'https://api.restful-api.dev/objects';

  getAll(): Observable<Product[]> {
    return this.http.get<Product[]>(this.url);
  }
}

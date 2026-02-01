import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { environment } from 'src/environments/environment';

@Injectable({ providedIn: 'root' })
export class ProductService {
  api = environment.apiUrl;

  constructor(private http: HttpClient) {}

  getProducts() {
    return this.http.get<any[]>(`${this.api}/products`);
  }

  createProduct(data: any) {
    return this.http.post(`${this.api}/products`, data);
  }

  deleteProduct(id: number) {
    return this.http.delete(`${this.api}/products/${id}`);
  }
}

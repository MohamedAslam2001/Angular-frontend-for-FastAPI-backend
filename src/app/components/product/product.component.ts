import { Component, OnInit } from '@angular/core';
import { ProductService } from 'src/app/services/product.service';

@Component({
  selector: 'app-product',
  templateUrl: './product.component.html',
  styleUrls: ['./product.component.css']  
})
export class ProductComponent implements OnInit {
  products: any[] = [];
  name = '';
  price = 0;

  constructor(private service: ProductService) {}

  ngOnInit() {
    this.loadProducts();
  }

  loadProducts() {
    this.service.getProducts().subscribe(res => this.products = res);
  }

  addProduct() {
    this.service.createProduct({ name: this.name, price: this.price })
      .subscribe(() => {
        this.name = '';
        this.price = 0;
        this.loadProducts();
      });
  }

  delete(id: number) {
    this.service.deleteProduct(id).subscribe(() => this.loadProducts());
  }
}

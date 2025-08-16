import { Component, inject, OnInit } from '@angular/core';
import { ProductService } from '../services/product.service';
import { product } from '../modules/product';

@Component({
  selector: 'app-all-products',
  imports: [],
  templateUrl: './all-products.component.html',
  styleUrl: './all-products.component.css'
})
export class AllProductsComponent implements OnInit{
  productService = inject(ProductService);
  products:product[] = [];

  ngOnInit(): void {
    this.getProducts();
  }

  getProducts() {
    this.productService.getProducts().subscribe((products)=>{
      products.map((product:product)=>{
        product.img = product.img.replace('/imges','http://localhost:3000/imgs');
      })
      this.products = products;
    })
  }
}

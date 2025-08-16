import { Injectable, inject } from '@angular/core';
import { BehaviorSubject } from 'rxjs';
import { HttpClient } from '@angular/common/http';

@Injectable({
  providedIn: 'root',
})
export class CartService {
  http = inject(HttpClient);

  baseURL = 'http://localhost:3000/cart';
  
  addToCart(cartItem: any) {
    return this.http.post(this.baseURL+'/addtocart', cartItem);
  }

  getCartItems(id:string) {
    return this.http.get<[]>(this.baseURL+`${id}`);
  }

  clearCart() {
    return this.http.delete(this.baseURL+'/clearcart');
  }

  removeFromCart(){
    return this.http.delete(this.baseURL+'/removefromcart');
  }

  getTotalPrice(cartItems: any[]) {
    return cartItems.reduce(
      (total, item) => total + item.price * item.quantity,
      0
    );
  }
}

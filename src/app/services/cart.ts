import { Injectable, signal } from '@angular/core';
import { Product } from '../models/product.model';

@Injectable({
  providedIn: 'root'
})
export class Cart {
  cart = signal<Product[]>([])

  addToCart(product: Product){
    if(product.stock){
      this.cart.set([...this.cart(), product]);
    }
  }

  removeFromCart(id: number){
    this.cart.set(this.cart().filter((item) => item.id != id))
  }
  
}

import { Component, inject } from '@angular/core';
import { Cart } from '../../services/cart';
import { CartItem } from './cart-item/cart-item';
import { OrderSummary } from "./order-summary/order-summary";

@Component({
  selector: 'app-cart-list',
  imports: [CartItem, OrderSummary],
  templateUrl: './cart-list.html',
  styleUrl: './cart-list.css'
})
export class CartList {

  cartService = inject(Cart)



}

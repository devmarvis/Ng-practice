import { Component, signal } from '@angular/core';
import { Product } from '../../models/product.model';
import { ProductCard } from './product-card/product-card';

@Component({
  selector: 'app-products-list',
  imports: [ProductCard],
  templateUrl: './products-list.html',
  styleUrl: './products-list.css'
})
export class ProductsList {

  products = signal<Product[]>([
    {
        id: 1,
        title: "Wireless Bluetooth Headphones",
        image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500&h=500&fit=crop",
        price: 79.99,
        stock: 25
    },
    {
        id: 2,
        title: "Ergonomic Gaming Chair",
        image: "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=500&h=500&fit=crop",
        price: 299.99,
        stock: 8
    },
    {
        id: 3,
        title: "Stainless Steel Water Bottle",
        image: "https://images.unsplash.com/photo-1602143407151-7111542de6e8?w=500&h=500&fit=crop",
        price: 19.95
    },
    {
        id: 4,
        title: "Smart Fitness Watch",
        image: "https://images.unsplash.com/photo-1544117519-31a4b719223d?w=500&h=500&fit=crop",
        price: 199.00,
        stock: 42
    },
    {
        id: 5,
        title: "Organic Cotton T-Shirt",
        image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=500&h=500&fit=crop",
        price: 29.99,
        stock: 75
    },
    {
        id: 6,
        title: "LED Desk Lamp with USB Charging",
        image: "https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=500&h=500&fit=crop",
        price: 45.00,
        stock: 33
    },
  ])

}

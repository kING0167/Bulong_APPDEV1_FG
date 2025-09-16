import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';

@Component({
  selector: 'app-cart',
  imports: [CommonModule, RouterLink],
  templateUrl: './cart.html',
  styleUrl: './cart.css'
})
export class Cart {
  items: any[] = [];
item: any;

  constructor(private route: ActivatedRoute) {}
  
  ngOnInit() {
  // Only load items from localStorage
  const stored = localStorage.getItem('cartItems');
  this.items = stored ? JSON.parse(stored) : [];
}

  removeItem(index: number) {
    const removedItem = this.items[index];

    // ✅ Restore stock back to products
    const storedProducts = localStorage.getItem('products');
    if (storedProducts) {
      const products = JSON.parse(storedProducts);

      const product = products.find((p: any) => p.id === removedItem.id);
      if (product) {
        product.number += removedItem.quantity || 1;
      }

      // Save updated stock
      localStorage.setItem('products', JSON.stringify(products));
    }

    // ✅ Remove from cart
    this.items.splice(index, 1);
    localStorage.setItem('cartItems', JSON.stringify(this.items));
  }

}

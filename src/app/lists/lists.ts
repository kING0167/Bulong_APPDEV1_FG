import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-lists',
  imports: [CommonModule, RouterLink, FormsModule],
  templateUrl: './lists.html',
  styleUrl: './lists.css'
})
export class Lists {
searchTerm: string = '';

  products = [
    {number:3, id: 1, name: 'Roses', price: 3, description: 'Red beautiful petals'},
    {number:3, id: 2, name: 'Tulips', price: 4, description: 'Two pink petals'},
    {number:3, id: 3, name: 'Sunflowers', price: 5, description: 'Very bright charming color'},
    {number:3, id: 4, name: 'Lilies', price: 6, description: 'Cute white petals'},
    {number:3, id: 5, name: 'Orchids', price: 6, description: 'Very elegant flowers'},
  ];


  filteredProducts() {
    if (!this.searchTerm) {
      return this.products;
    }
    const term = this.searchTerm.toLowerCase();
    return this.products.filter(product =>
      product.name.toLowerCase().includes(term) ||
      product.description.toLowerCase().includes(term)
    );
  }

  decreaseStock(product: any) {
    if (product.number > 0) {
      product.number--;

      // Save updated products (stock) back to localStorage
      localStorage.setItem('products', JSON.stringify(this.products));

      // Load existing cart
      let cartItems = JSON.parse(localStorage.getItem('cartItems') || '[]');

      // Check if product already exists in cart
      const existingItem = cartItems.find((item: any) => item.id === product.id);

      if (existingItem) {
        existingItem.quantity += 1;
      } else {
        cartItems.push({
          id: product.id,
          name: product.name,
          price: product.price,
          quantity: 1
        });
      }

      // Save back to localStorage
      localStorage.setItem('cartItems', JSON.stringify(cartItems));
    }
  }

  ngOnInit() {
    const storedProducts = localStorage.getItem('products');
    if (storedProducts) {
      this.products = JSON.parse(storedProducts);
    }
  }
  

}

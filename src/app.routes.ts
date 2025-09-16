import { Routes } from '@angular/router';
import { Home } from './app/home/home';
import { Lists } from './app/lists/lists';
import { Cart } from './app/cart/cart';

export const routes: Routes = [
    {path: '', component: Home},
    {path: 'lists', component: Lists},
    {path: 'cart', component: Cart}
];

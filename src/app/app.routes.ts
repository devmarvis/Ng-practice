import { Routes } from '@angular/router';
import { Layout } from './components/layout/layout';
import { ProductsList } from './pages/products-list/products-list';
import { CartList } from './pages/cart-list/cart-list';
import { Login } from './pages/login/login';


export const routes: Routes = [
    {
        path: "",
        component: Layout,
        children: [
            {
                path: "",
                component: ProductsList
            },
            {
                path: "cart",
                component: CartList
            },
            {
                path: "login",
                component: Login
            }
            
        ]
    }
];

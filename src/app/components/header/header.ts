import { Component, inject } from '@angular/core';
import { PrimaryButton } from "../primary-button/primary-button";
import { Cart } from '../../services/cart';
import { Router, RouterLink } from '@angular/router';

@Component({
  selector: 'app-header',
  imports: [PrimaryButton, RouterLink],
  templateUrl: './header.html',
  styleUrl: './header.css'
})
export class Header {

  cartService = inject(Cart)

  router = inject(Router)

  handleCartClicked(){
    const userCred = localStorage.getItem("userCred")
    if (userCred != null){
      this.router.navigateByUrl("login")
    }else {
      this.router.navigateByUrl("cart")
    }
  }

}

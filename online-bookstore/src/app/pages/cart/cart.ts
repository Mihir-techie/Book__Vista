import { Component } from '@angular/core';
import { CartService } from '../../services/cart';
import { CommonModule } from '@angular/common';

@Component({
  selector:'app-cart',
  standalone:true,
  imports:[CommonModule],
  templateUrl:'./cart.html',
  styleUrl:'./cart.css'
})

export class CartComponent{

cartItems:any[]

constructor(private cartService:CartService){

this.cartItems = this.cartService.getCartItems()

}

}
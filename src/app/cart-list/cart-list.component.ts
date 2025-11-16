import { Component, OnInit } from '@angular/core';
import { CartService } from '../cart.service';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { CurrencyPipe } from '@angular/common';

@Component({
  selector: 'app-cart-list',
  standalone: true,
  templateUrl: './cart-list.component.html',
  styleUrls: ['./cart-list.component.css'],
  imports: [CommonModule, RouterModule, CurrencyPipe]
})
export class CartListComponent implements OnInit {

  carts: any[] = [];

  constructor(private cartService: CartService) {}

  ngOnInit() {
    this.cartService.getAllCarts().subscribe((res: any) => {
      this.carts = res.carts;
    });
  }
}

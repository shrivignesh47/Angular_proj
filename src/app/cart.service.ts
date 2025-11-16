import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';

@Injectable({
  providedIn: 'root'
})
export class CartService {

  private api = 'https://dummyjson.com/carts';

  constructor(private http: HttpClient) {}

  getAllCarts() {
    return this.http.get(this.api);
  }

  getCartById(id: number) {
    return this.http.get(`${this.api}/${id}`);
  }
}

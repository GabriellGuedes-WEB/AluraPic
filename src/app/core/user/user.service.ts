import { TokenService } from './../token/token.service';
import { Injectable } from "@angular/core";
import { Subject } from "rxjs";
import { User } from "./user";
import decode from 'jwt-decode';

@Injectable({ providedIn : 'root'})
export class UserService {

  private userSubject = new Subject<User>();

  constructor(private tokenService: TokenService) {

    this.tokenService.hasToken() &&
     this.decodeAndNotfy();
  }

  setToken(token: string) {
     this.tokenService.setToken(token);
     this.decodeAndNotfy();
  }

  getUser() {}

  private decodeAndNotfy() {
  const token = this.tokenService.getToken();

  if (token) {
    const user = decode(token) as User;
    this.userSubject.next(user);
  }
}

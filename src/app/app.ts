import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Login } from "./login/login";

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Login],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('04-08-2026');
  count=0;
  handleClick(val: string) {
    if (val === 'increment') {
      this.count++;
    } else if (val === 'decrement') {
      this.count--;
    } else if (val === 'reset') {
      this.count = 0;
    }
  
  }
}

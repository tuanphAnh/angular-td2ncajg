import { Component } from '@angular/core';
@Component({
  selector: 'app-root',
  standalone: true,
  templateUrl: './app.html',
  styleUrls: ['./app.css'],
})
export class AppComponent {
  name = 'phan anh tuan';
  user = {
    name: 'phan',
    age: 22,
  };

  handler() {
    console.log('clicked');
  }
}

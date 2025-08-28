import { Component } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatMenuModule } from '@angular/material/menu';

@Component({
  selector: 'app-home',
  imports: [
    MatButtonModule,
    MatMenuModule
  ],
  templateUrl: './home.html',
  styleUrl: './home.scss'
})
export class Home {

}

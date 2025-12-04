import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { NavbarComponent } from '../../navbar/navbar.component';
import { FooterComponent } from '../../footer/footer.component';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [RouterLink, CommonModule],
  templateUrl: './home.component.html',
  styleUrl: './home.component.scss',
})
export class HomeComponent {
  productos = [
    {
      nombre: 'Laptop',
      precio: 2500,
      stock: 3,
      img: 'https://i.pinimg.com/736x/54/74/f8/5474f8f10af04e82096cbc9d629a7fde.jpg',
    },
    {
      nombre: 'Mouse',
      precio: 50,
      stock: 0,
      img: 'https://http2.mlstatic.com/D_NQ_NP_767390-MLA51439543986_092022-O.webp',
    },
    {
      nombre: 'Teclado',
      precio: 1200,
      stock: 5,
      img: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQxna0KGEsGSh4i9R40U8-o1EO2jxeS5AbIKA&s',
    },
    {
      nombre: 'PC Gamer',
      precio: 15200,
      stock: 5,
      img: 'https://m.media-amazon.com/images/I/71m3+ktwZRL.jpg',
    },
  ];
}

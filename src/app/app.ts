import { Component } from '@angular/core';
import { CardItem } from './card-item/card-item';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CardItem, CommonModule],
  templateUrl: './app.html',
  styleUrls: ['./app.scss']
})
export class AppComponent {
  destinos = [
    { nome: 'Rio de Janeiro', desc: 'Cidade maravilhosa com praias e Cristo Redentor', img: 'rio.jpg' },
    { nome: 'Paris', desc: 'A cidade luz com Torre Eiffel e cultura francesa', img: 'paris.jpg' },
    { nome: 'Tóquio', desc: 'Tecnologia e tradição se encontram no Japão', img: 'tokyo.jpg' }
  ];
}
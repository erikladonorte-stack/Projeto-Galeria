import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-card-item',
  standalone: true,
  imports: [],
  templateUrl: './card-item.html',
  styleUrl: './card-item.scss'
})
export class CardItem {
  @Input() destino: any;
}
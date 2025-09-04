import { Component, EventEmitter, Output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-price-filter',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './price-filter.component.html',
  styleUrls: ['./price-filter.component.css']
})
export class PriceFilterComponent {
  minPrice: number | null = null;
  maxPrice: number | null = null;

  @Output() filterChange = new EventEmitter<{ minPrice?: number; maxPrice?: number }>();

  constructor() { }

  applyFilter(): void {
    const filter: { minPrice?: number; maxPrice?: number } = {};
    if (this.minPrice != null) {
      filter.minPrice = this.minPrice;
    }
    if (this.maxPrice != null) {
      filter.maxPrice = this.maxPrice;
    }
    this.filterChange.emit(filter);
  }

  clearFilter(): void {
    this.minPrice = null;
    this.maxPrice = null;
    this.filterChange.emit({});
  }
}

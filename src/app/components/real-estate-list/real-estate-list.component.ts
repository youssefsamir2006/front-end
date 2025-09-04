import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RealEstate } from '../../models/realEstate.model';
import { RealEstateService } from '../../services/real-estate.service';
import { PriceFilterComponent } from '../shared/price-filter/price-filter.component';

@Component({
  selector: 'app-real-estate-list',
  standalone: true,
  imports: [CommonModule, PriceFilterComponent],
  templateUrl: './real-estate-list.component.html',
  styleUrls: ['./real-estate-list.component.css']
})
export class RealEstateListComponent implements OnInit {
  properties: RealEstate[] = [];

  constructor(private realEstateService: RealEstateService) { }

  ngOnInit(): void {
    this.loadProperties(); // Load initial full list
  }

  loadProperties(filter?: { minPrice?: number; maxPrice?: number }): void {
    this.realEstateService.getProperties(filter).subscribe(data => {
      this.properties = data;
    });
  }

  onFilterChange(filter: { minPrice?: number; maxPrice?: number }): void {
    this.loadProperties(filter);
  }
}

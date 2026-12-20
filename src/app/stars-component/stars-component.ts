/*
* File: stars-component.ts
* Author: Tóth Gergely
* Copyright: 2026, Tóth Gergely
* Group: Szoft II/N
* Date: 2026-12-20
* Github: https://github.com/togethHUN/
* Licenc: MIT
*/





import { Component, OnInit, inject, signal } from '@angular/core'; 
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { StarService, Star } from '../shared/star-service';

@Component({
  selector: 'app-stars-component',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './stars-component.html',
  styleUrl: './stars-component.css'
})
export class StarsComponent implements OnInit {
  private readonly starService = inject(StarService);

  stars = signal<Star[]>([]); 

  newStar: Star = {
    name: '',
    magnitude: 0,
    distance: 0,
    spectrum: ''
  };

  ngOnInit(): void {
    this.getStars();
  }

  getStars(): void {
    this.starService.getStars().subscribe({
      next: (res: any) => {
        console.log('Kapott adat:', res);
        this.stars.set(res.data || []); 
      },
      error: (err) => console.error('Hiba a lekérés során:', err)
    });
  }

  addStar(): void {
    if (!this.newStar.name || !this.newStar.spectrum) {
      return;
    }
    this.starService.addStar(this.newStar).subscribe({
      next: () => {
        this.getStars();
        this.newStar = { name: '', magnitude: 0, distance: 0, spectrum: '' };
      },
      error: (err) => console.error('Hiba a mentés során:', err)
    });
  }
}
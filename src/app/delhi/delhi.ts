import { Component, OnInit  } from '@angular/core';
import { RouterLink, RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-delhi',
  imports: [RouterOutlet,RouterLink],
  templateUrl: './delhi.html',
  styleUrl: './delhi.css'
})
export class Delhi implements OnInit {
  index = 0;
  slides: HTMLElement | null = null;
  total = 0;

  ngOnInit(): void {
    this.slides = document.getElementById("slides");
    if (this.slides) {
      this.total = this.slides.children.length;
      setInterval(() => this.nextSlide(), 4000);
    }
  }

  showSlide(i: number) {
    if (!this.slides) return;
    this.index = (i + this.total) % this.total;
    this.slides.style.transform = "translateX(" + (-this.index * 100) + "%)";
  }

  nextSlide() {
    this.showSlide(this.index + 1);
  }

  prevSlide() {
    this.showSlide(this.index - 1);
  }
}
 

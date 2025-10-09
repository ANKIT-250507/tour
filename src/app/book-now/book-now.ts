import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-book-now',
  imports: [CommonModule,FormsModule],
  templateUrl: './book-now.html',
  styleUrl: './book-now.css'
})
export class BookNow {
approxPrice: number = 0;

  locationPrices: any = {
    mumbai: 5000,
    delhi: 4500,
    kerala: 6000,
    goa: 5500,
    jaipur: 5000,
    varanasi: 4000,
    jaisalmer: 5200,
    ladakh: 8000,
    manali: 6500,
    shimla: 6000,
    amritsar: 4800,
    sikkim: 7000,
    mussoorie: 5500,
    hyderabad: 4500,
    puducherry: 5000
  };

  calculatePrice() {
    const people = Number((<HTMLInputElement>document.getElementById('people'))?.value) || 1;
    const location = (<HTMLSelectElement>document.getElementById('location'))?.value;

    if (location) {
      this.approxPrice = this.locationPrices[location] * people;
    }
  }

  submitBooking() {
    alert(`🎉 Booking Confirmed!\nYour approx price is ₹${this.approxPrice}\nWe will contact you soon.`);
  }}

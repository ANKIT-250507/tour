import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-contact',
  imports: [CommonModule,FormsModule],
  templateUrl: './contact.html',
  styleUrl: './contact.css'
})
export class Contact {
    formData = { name: '', email: '', subject: '', message: '' };
  successMessage = '';

  onSubmit() {
    this.successMessage = `Thank you, ${this.formData.name}! We'll get back to you soon 😊`;
    this.formData = { name: '', email: '', subject: '', message: '' };
  }
}

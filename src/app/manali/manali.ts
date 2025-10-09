import { Component } from '@angular/core';
import { RouterLink, RouterModule } from '@angular/router';

@Component({
  selector: 'app-manali',
  imports: [RouterLink,RouterModule],
  templateUrl: './manali.html',
  styleUrl: './manali.css'
})
export class Manali {
openMap() {
    window.open('https://maps.google.com/?q=Manali,Himachal Pradesh', '_blank');
  }
}

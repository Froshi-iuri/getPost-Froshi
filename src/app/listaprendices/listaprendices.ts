import { CommonModule } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { ChangeDetectorRef, Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-listaprendices',
  imports: [CommonModule, FormsModule],
  templateUrl: './listaprendices.html',
  styleUrl: './listaprendices.css',
})

export class Listaprendices {
  api = "https://pghrprnrnmeayjnqpeil.supabase.co/rest/v1/aprendices"
  apprentices: any[] = []

  constructor(private http: HttpClient, private cdr: ChangeDetectorRef){}

  ngOnInit(){
    this.getApprentice()
  }

  getApprentice(){
    this.http.get(this.api,
      {
        headers:{
          Authorization: 'Bearer sb_publishable_rp8sf9fr5ppwIRoN9_rGKw_-Z2aBM53',
          apikey: 'sb_publishable_rp8sf9fr5ppwIRoN9_rGKw_-Z2aBM53',
          'Content-Type': 'application/json'
        }
      }
    ).subscribe({
      next: (response: any)=>{
        this.apprentices = response
      }
    })
  }
}

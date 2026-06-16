import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { HttpClient } from '@angular/common/http';
import { ChangeDetectorRef } from '@angular/core';

@Component({
  selector: 'app-aprendices',
  imports: [CommonModule, FormsModule],
  templateUrl: './aprendices.html',
  styleUrl: './aprendices.css',
})
export class Aprendices {
  api = "https://pghrprnrnmeayjnqpeil.supabase.co/rest/v1/aprendices"
  TApprentice: any[] = []
  newApprentice={
    nombre:'',
    apellido:'',
    ficha:'',
    correo:''
  }
  constructor (private http:HttpClient, private cdr: ChangeDetectorRef){}


  registerApprentice(){
    this.http.post(this.api, this.newApprentice,
      {
        headers:{
          Authorization: 'Bearer sb_publishable_rp8sf9fr5ppwIRoN9_rGKw_-Z2aBM53',
          apikey: 'sb_publishable_rp8sf9fr5ppwIRoN9_rGKw_-Z2aBM53',
          'Content-Type': 'application/json'
        }
      }
    ).subscribe({
      next:(response: any)=>{
        alert("New apprentice was added" + response)
      }
    })
  }
}


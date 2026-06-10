import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { HttpClient } from '@angular/common/http';

@Component({
  selector: 'app-aprendices',
  imports: [CommonModule, FormsModule],
  templateUrl: './aprendices.html',
  styleUrl: './aprendices.css',
})
export class Aprendices {
  api = "https://pghrprnrnmeayjnqpeil.supabase.co/rest/v1/aprendices"
  newApprentice={
    nombre:'',
    apellido:'',
    ficha:'',
    correo:''
  }
  constructor (private http:HttpClient){}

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
      next:(response)=>{
        alert("New apprentice was added" + response)
      }
    })
  }
}
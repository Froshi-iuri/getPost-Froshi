import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { HttpClient } from '@angular/common/http';

@Component({
  selector: 'app-cursos',
  imports: [CommonModule, FormsModule],
  templateUrl: './cursos.html',
  styleUrl: './cursos.css',
})
export class Cursos {
  api = 'https://pghrprnrnmeayjnqpeil.supabase.co/rest/v1/cursos'
  newCourse ={
    nombre: '',
    duracion: 0,
    jornada: '',
  }
  constructor(private http: HttpClient){}

  createCurso (){
    this.http.post(this.api, this.newCourse,
      {
        headers:{
          Authorization: 'Bearer sb_publishable_rp8sf9fr5ppwIRoN9_rGKw_-Z2aBM53',
          apikey: 'sb_publishable_rp8sf9fr5ppwIRoN9_rGKw_-Z2aBM53',
          'Content-Type': 'application/json'
        }
      }
    ).subscribe({
      next: (response)=>{
        alert ("new course was created" + response)
      }
    })
  }
}

import { Component } from '@angular/core';

interface Apprentice{
  id:string,
  aprendiz_id:string,
  curso_id:string,
  fecha_matricula:string,
  estado:string
}

@Component({
  selector: 'app-listaprendices',
  imports: [],
  templateUrl: './listaprendices.html',
  styleUrl: './listaprendices.css',
})
export class Listaprendices {}

import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Aprendices } from './aprendices/aprendices';
import { Cursos } from './cursos/cursos';
import { Instructores } from './instructores/instructores';
import { Matriculas } from './matriculas/matriculas';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Aprendices, Cursos, Instructores, Matriculas],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('apiconsumed');
}

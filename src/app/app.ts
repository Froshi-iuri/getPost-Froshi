import { RouterOutlet, RouterLinkWithHref } from '@angular/router';
import { RouterLink } from '@angular/router';
import { Component, signal } from '@angular/core';
import { Aprendices } from './aprendices/aprendices';
import { Cursos } from './cursos/cursos';
import { Instructores } from './instructores/instructores';
import { Matriculas } from './matriculas/matriculas';
import { Listaprendices } from './listaprendices/listaprendices';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Aprendices, Cursos, Instructores, Matriculas, Listaprendices, RouterLinkWithHref, RouterLink],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('apiconsumed');
}

import { Routes } from '@angular/router';
import { Listaprendices } from './listaprendices/listaprendices';
import { Aprendices } from './aprendices/aprendices';
import { Listcursos } from './listcursos/listcursos';
import { Paginaprincipal } from './paginaprincipal/paginaprincipal';
import { Cursos } from './cursos/cursos';
import { Instructores } from './instructores/instructores';
import { Matriculas } from './matriculas/matriculas';
import { Listinstructores } from './listinstructores/listinstructores';
import { Listmatriculas } from './listmatriculas/listmatriculas';



export const routes: Routes = [
  {path: '', component: Paginaprincipal},
  {path: 'aprendices', component: Aprendices},
  {path: 'cursos', component: Cursos},
  {path: 'instructores', component: Instructores},
  {path: 'matriculas', component: Matriculas},
  {path: 'listaaprendices', component: Listaprendices},
  {path: 'listacursos', component: Listcursos},
  {path: 'listainstructores', component: Listinstructores},
  {path: 'listamatriculas', component: Listmatriculas},
];

import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { HttpClient } from '@angular/common/http';

@Component({
  selector: 'app-matriculas',
  imports: [CommonModule, FormsModule],
  templateUrl: './matriculas.html',
  styleUrl: './matriculas.css',
})
export class Matriculas {}

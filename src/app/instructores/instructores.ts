import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { HttpClient } from '@angular/common/http';

@Component({
  selector: 'app-instructores',
  imports: [CommonModule, FormsModule],
  templateUrl: './instructores.html',
  styleUrl: './instructores.css',
})
export class Instructores {}

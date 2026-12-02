import { Component } from '@angular/core';
import { Header } from '../header/header';
import { Footer } from '../footer/footer';
import { RouterLink } from '@angular/router';


@Component({
  selector: 'app-recipies',
  imports: [Header, Footer,RouterLink],
  templateUrl: './recipies.html',
  styleUrl: './recipies.css',
})
export class Recipies { }

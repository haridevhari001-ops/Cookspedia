import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Header } from '../header/header';
import { Footer } from '../footer/footer';
@Component({
  selector: 'app-pnf',
  imports: [RouterLink, Header, Footer],
  templateUrl: './pnf.html',
  styleUrl: './pnf.css',
})
export class Pnf { }

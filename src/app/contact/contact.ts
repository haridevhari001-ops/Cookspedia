import { Component } from '@angular/core';
import { Header } from '../header/header';
import { Footer } from '../footer/footer';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-contact',
  imports: [RouterLink, Header, Footer],
  templateUrl: './contact.html',
  styleUrl: './contact.css',
})
export class Contact { }

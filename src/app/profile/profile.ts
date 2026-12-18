import { Component } from '@angular/core';
import { Header } from '../header/header';
import { Footer } from '../footer/footer';
import { Sidebar } from '../sidebar/sidebar'
@Component({
  selector: 'app-profile',
  imports: [Header, Footer, Sidebar],
  templateUrl: './profile.html',
  styleUrl: './profile.css',
})
export class Profile {

}
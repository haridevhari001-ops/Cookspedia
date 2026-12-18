import { Component } from '@angular/core';
import { Sidebar } from '../sidebar/sidebar';

@Component({
  selector: 'app-users',
  standalone: true,
  imports: [Sidebar],
  templateUrl: './users.html',
  styleUrl: './users.css'
})
export class Users { }
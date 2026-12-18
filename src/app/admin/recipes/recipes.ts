import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Sidebar } from '../sidebar/sidebar';
import { Api } from '../../service/api';
import { OnInit } from '@angular/core';


@Component({
  selector: 'app-recipes',
  standalone: true,
  imports: [RouterLink, Sidebar],
  templateUrl: './recipes.html',
  styleUrl: './recipes.css'
})
export class Recipes implements OnInit {
  recipeList: any[] = []

  constructor(private api: Api) { }

  ngOnInit(): void {
    this.getData()
  }
  getData() {
    this.api.allRecipesApi().subscribe({
      next: (res: any) => {
        console.log(res)
        this.recipeList = res
      },
      error: (err: any) => {
        console.log(err)
      }
    })
  }
}
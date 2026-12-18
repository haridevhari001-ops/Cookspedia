
import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { Api } from '../service/api';
import { Recipe } from '../Model/recipeModel';
import { Header } from '../header/header';
import { Footer } from '../footer/footer';

@Component({
  selector: 'app-details',
  imports: [Header, Footer],
  templateUrl: './details.html',
  styleUrl: './details.css',
})
export class Details implements OnInit {

  recipe_id: string = "";
  recipeDetails: Recipe | null = null;

  constructor(
    private ar: ActivatedRoute,
    private api: Api
  ) { }

  ngOnInit(): void {
    this.ar.params.subscribe({
      next: (val: any) => {
        this.recipe_id = val.id;
        console.log("Recipe ID:", this.recipe_id);
        this.getData();
      }
    });
  }

  getData() {
    this.api.getRecipeDetails(this.recipe_id).subscribe({
      next: (val: any) => {
        console.log("Recipe Details:", val);
        this.recipeDetails = val;
      },
      error: (err: any) => {
        console.log("Error fetching recipe:", err);
      }
    });
  }
}

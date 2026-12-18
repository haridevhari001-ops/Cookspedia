import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { AdminModlueRoutingModule } from './admin-modlue-routing-module';
import { Users } from './users/users';
import { Dashboard } from './dashboard/dashboard';
import { Downloads } from './downloads/downloads';
import { Recipes } from './recipes/recipes';
import { ManageRecipe } from './manage-recipe/manage-recipe';
import { Feedback } from './feedback/feedback';
import { Sidebar } from './sidebar/sidebar';

@NgModule({
  declarations: [
    Dashboard,
    Downloads,
    ManageRecipe,
    Feedback
  ],
  imports: [
    Users,
    Recipes,
    Sidebar,
    CommonModule,
    AdminModlueRoutingModule
  ],
})
export class AdminModlueModule { }
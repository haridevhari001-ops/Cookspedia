import { Routes } from '@angular/router';
import { Home } from './home/home';
import { Recipes } from './recipies/recipies';
import { Details } from './details/details';
import { About } from './about/about';
import { Contact } from './contact/contact';
import { Login } from './login/login';
import { Register } from './register/register';
import { Profile } from './profile/profile';
import { SavedRecipies } from './saved-recipies/saved-recipies';
import { Pnf } from './pnf/pnf';


export const routes: Routes = [
    {
        path: 'admin',
        loadChildren: () => import('./admin/admin-modlue-module')
            .then(module => module.AdminModlueModule)
    },
    { path: '', component: Home },
    { path: 'recipes', component: Recipes },
    { path: 'details/:id', component: Details },
    { path: 'about', component: About },
    { path: 'contact', component: Contact },
    { path: 'profile', component: Profile },
    { path: 'saved', component: SavedRecipies },
    { path: 'signin', component: Login },
    { path: 'signup', component: Register },
    { path: '**', component: Pnf },
];
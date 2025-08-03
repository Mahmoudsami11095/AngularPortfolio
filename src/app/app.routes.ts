import { Routes } from '@angular/router';
import { Home } from './pages/home/home';
import { Portfolio } from './pages/portfolio/portfolio';
import { About } from './pages/about/about';
import { Contact } from './pages/contact/contact';

export const routes: Routes = [
    {
        path: '',
        component: Home,
        title: 'Home',
    },
  { path: 'portfolio', component: Portfolio, title: 'Portfolio' },
  { path: 'about', component: About, title: 'About' },
  { path: 'contact', component: Contact, title: 'Contact' },

  // Wildcard route for a 404 page (redirects to home for simplicity)
  { path: '**', redirectTo: '', pathMatch: 'full' }  
        
];

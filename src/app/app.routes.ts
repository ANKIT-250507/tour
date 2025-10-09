import { Routes } from '@angular/router';
import { Home } from './home/home';
import { Mumbai } from './mumbai/mumbai';
import { Delhi } from './delhi/delhi';
import { Kerala } from './kerala/kerala';
import { Goa } from './goa/goa';
import { Jaipur } from './jaipur/jaipur';
import { Varanasi } from './varanasi/varanasi';
import { Jaisalmer } from './jaisalmer/jaisalmer';
import { Ladakh } from './ladakh/ladakh';
import { Manali } from './manali/manali';
import { Shimla } from './shimla/shimla';
import { Amritsar } from './amritsar/amritsar';
import { Sikkim } from './sikkim/sikkim';
import { Mussoorie } from './mussoorie/mussoorie';
import { Hyderabad } from './hyderabad/hyderabad';
import { Puducherry } from './puducherry/puducherry';
import { AboutUs } from './about-us/about-us';
import { BookNow } from './book-now/book-now';
import { Contact } from './contact/contact';

export const routes: Routes = [
    {path:"",component:Home},
    {path:"mumbai",component:Mumbai},
    {path:"delhi",component:Delhi},
    {path:"kerala",component:Kerala},
    {path:"goa",component:Goa},
    {path:"jaipur",component:Jaipur},
    {path:"varanasi",component:Varanasi},
    {path:"jaisalmer",component:Jaisalmer},
    {path:"ladakh",component:Ladakh},
    {path:"manali",component:Manali},
    {path:"shimla",component:Shimla},
    {path:"amritsar",component:Amritsar},
    {path:"sikkim",component:Sikkim},
    {path:"mussoorie",component:Mussoorie},
    {path:"hyderabad",component:Hyderabad},
    {path:"puducherry",component:Puducherry},
    {path:"about-us",component:AboutUs},
    {path:"app-book-now",component:BookNow},
    {path:'contact-us',component:Contact}




];

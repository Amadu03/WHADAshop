import { Component, importProvidersFrom } from "@angular/core"; 
import { Header } from "./header/header";
import { HeroSection } from "./hero-section/hero-section";
import { Collection } from "./collection/collection";
import { ClassicInvent } from "./classic-invent/classic-invent";
import { BestSeller } from "./best-seller/best-seller";
import { Offre } from "./offre/offre";




@Component({  
  selector: 'app-root', 
  imports: [ Header,
              HeroSection,
              Collection,
              ClassicInvent,
              BestSeller,
              Offre
  ],
  templateUrl: './app.html',  
  styleUrls: ['./app.css']  
})
export class App { 

}
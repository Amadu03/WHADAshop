import { Component, importProvidersFrom } from "@angular/core"; 
import { Header } from "./header/header";
import { HeroSection } from "./hero-section/hero-section";
import { Collection } from "./collection/collection";




@Component({  
  selector: 'app-root', 
  imports: [Header,HeroSection,Collection],
  templateUrl: './app.html',  
  styleUrls: ['./app.css']  
})
export class App { 

}
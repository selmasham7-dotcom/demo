import { Component, contentChild, contentChildren, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Navbar } from "./navbar/navbar";
import { Carousel } from './carousel/carousel';
import { Accordion } from "./accordion/accordion";
import { About } from "./about/about";
import { Contact } from './contact/contact';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Navbar,Carousel,Accordion,About,Contact],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('SELMA');
}

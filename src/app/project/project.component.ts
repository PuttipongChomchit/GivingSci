import { Component, ElementRef, Inject } from '@angular/core';
import { Router } from '@angular/router';
@Component({
  selector: 'app-project',
  templateUrl: './project.component.html',
  styleUrls: ['./project.component.css']
})
export class ProjectComponent {

  elementRef: ElementRef;
  rout;
  constructor(@Inject(ElementRef) elementRef: ElementRef,router: Router) { 
    this.elementRef = elementRef;
    this.rout = router
  }

  loadDonate(){
    this.rout.navigateByUrl('donate');
  }
}

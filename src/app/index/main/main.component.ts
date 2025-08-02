import { Component, ElementRef, Inject , OnInit } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-main',
  templateUrl: './main.component.html',
  styleUrls: ['./main.component.css']
})
export class MainComponent implements OnInit {

  elementRef: ElementRef;
  router;
  constructor(@Inject(ElementRef) elementRef: ElementRef,router: Router) { 
    this.elementRef = elementRef;
    this.router = router;
  }

  ngOnInit(): void {
  }

  loadProject(){
    this.router.navigateByUrl('project')
  }

  

}

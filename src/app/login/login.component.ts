import { Component, OnInit,ElementRef, Inject, EventEmitter, Output} from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css']
})
export class LoginComponent implements OnInit {

  @Output() login = new EventEmitter<string>();
  editLogin(){
    this.login.emit('id');
  }
  
  elementRef: ElementRef;
  rout;
  
  constructor(@Inject(ElementRef) elementRef: ElementRef,router: Router) { 
    this.elementRef = elementRef;
    this.rout = router;
  }

  ngOnInit(): void {
  }
  
  displayLogin(){
    let box = this.elementRef.nativeElement.querySelector('#box-login');
    let login = this.elementRef.nativeElement.querySelector('#login');
    login.style.display = 'none';
  }

  loadAdmin(){
    this.rout.navigateByUrl('profile')
    this.editLogin();
    this.displayLogin();
  }

}
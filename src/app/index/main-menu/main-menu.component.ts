import { Component, ElementRef, Inject , OnInit ,HostListener} from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-main-menu',
  templateUrl: './main-menu.component.html',
  styleUrls: ['./main-menu.component.css']
})

export class MainMenuComponent implements OnInit{
  title = 'sci-mju-donation';

  elementRef: ElementRef;
  rout;
  constructor(@Inject(ElementRef) elementRef: ElementRef,router: Router) { 
    this.elementRef = elementRef;
    this.rout = router;
  }
  
  loadMain(){
    this.rout.navigateByUrl('home')
  }
  displayLogin(){
    this.elementRef.nativeElement.querySelector('#login').style.display = 'block';
  }

  ngOnInit(): void {
    //setTimeout(()=>{ this.footerAction();}, 100)
  }

  ngAfterViewInit() {
    let btns = this.elementRef.nativeElement.querySelectorAll('.nav > div');
    for (let i = 0; i < btns.length; i++) {
      btns[i].addEventListener("click",  () =>{this.removeActive(i)});
    }
  }

  removeActive(i: number){
    let btns = this.elementRef.nativeElement.querySelectorAll('.nav > div');
    if(btns[i].className != 'login'){
      let current = this.elementRef.nativeElement.querySelector('.active');
      current.className = current.className.replace("active", "");
      btns[i].className += "active";
    }
  }

  //@HostListener("click", ["$event"])
  @HostListener("wheel", ["$event"])
  showWigth(){
    const vw = Math.max(document.documentElement.clientWidth || 0, window.innerWidth || 0)
    const vh = Math.max(document.documentElement.clientHeight || 0, window.innerHeight || 0)
    
    this.elementRef.nativeElement.querySelector('#mWigth').innerText = vw + ' : ' +vh;
  }

  login = '';
  editLogin(id : string){
    this.login = id;
  }
  logout(){
    this.login = '';
    this.elementRef.nativeElement.querySelector('#login').style.display = 'block';
  }
  
  /*
  let footer = document.getElementById('footer');
            let rect = footer.getBoundingClientRect();
            document.getElementById('demo').innerText = rect.bottom + ' : '+rect.height;
            if(rect.bottom != 0){
                footer.style.position = 'fixed';
                footer.style.bottom = 0;
            }else{
                footer.style.position = 'relative';
            }
*/
  
}

import { Component } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-landing-page',
  imports: [],
  templateUrl: './landing-page.html',
  styleUrl: './landing-page.css',
})
export class LandingPage {



  todos:any=[
{
      "id": 1,
      "todo": "Do something nice for someone you care about",
      "completed": false,
      "userId": 152
    },
    {
      "id": 2,
      "todo": "Memorize a poem",
      "completed": true,
      "userId": 13
    },
    {
      "id": 3,
      "todo": "Watch a classic movie",
      "completed": true,
      "userId": 68
    }
  ]




  isStatus:boolean=true

// dependency injection - constructor(acess specifier var:className)

constructor(private route:Router){}

btnClick(){
  this.route.navigateByUrl('/register')
}










  // one way data binding (at a time only one way)


  
// string interpolation(ts->html)

dataBinding:string="String Interpolation"
version:Number=20


// property binding (ts->html)
imgUrl:string="https://miro.medium.com/v2/resize:fit:512/1*FKD2Uy_Q6r6AviZA2VD4RQ.png"

// event Binding (html->ts)   ,  there is no need to use function keyword for function bcz it is class

// btnClick(){
//   alert("Please Register First")
// }

// event binding using $event ( html->ts)  ,it is used to get value from input

getDetails(event:any){
  console.log(event.target.value);
  
}

//template reference variable (html->ts), instead of event here using a refernce variable
getName(name:any){
  console.log(name.value);
  
}
}

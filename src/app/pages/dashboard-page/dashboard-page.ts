import { Component, OnInit } from '@angular/core';
import { Apiservice } from '../../services/apiservice';

@Component({
  selector: 'app-dashboard-page',
  imports: [],
  templateUrl: './dashboard-page.html',
  styleUrl: './dashboard-page.css',
})
export class DashboardPage implements OnInit {

  users:any=[]

  constructor(private api:Apiservice){}
  ngOnInit(): void {
    this.getProduct()
  }

  getProduct(){
    this.api.getProductAPI().subscribe({
      next:(res:any)=>{
        console.log(res);
        this.users=res
      },
      error:(err:any)=>{
        console.log("error in api fetching"+err);
        
      }
    })
  }
}

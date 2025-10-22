import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from 'src/environments/environment';
import { SpinnerserviceService } from './spinnerservice.service';
import { NgxSpinnerService } from 'ngx-spinner';

@Injectable({
  providedIn: 'root'
})
export class ApiService {
  constructor(private http: HttpClient, private loading:SpinnerserviceService, private spinner: NgxSpinnerService) { }

  loadSpiner(){
    this.loading.isLoading.subscribe((res:boolean)=>{
      if(res){
        this.spinner.show()
      }else{
        this.spinner.hide()
      }
    })
  }

  createUser(data:any):Observable<any>{
    return this.http.post<any>(environment.baseUrl+"users/create", data)
  }
}

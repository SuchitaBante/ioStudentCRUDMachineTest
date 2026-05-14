import { Component, OnInit } from '@angular/core';
import { Istudent } from '../../models/student';

@Component({
  selector: 'app-stud-dashboard',
  templateUrl: './stud-dashboard.component.html',
  styleUrls: ['./stud-dashboard.component.scss']
})
export class StudDashboardComponent implements OnInit{


editObj !:Istudent; 

studArr: Istudent[]=[
  
  {
    id: 1,
    name: 'Ankit',
    age: 21,
    course: 'Angular',
    city: 'Mumbai'
  },
  {
    id: 2,
    name: 'Priya',
    age: 22,
    course: 'React',
    city: 'Pune'
  }
 
];

  
ngOnInit(): void {
  
}

getNewStudent(newStudentObj : Istudent){
this.studArr.unshift(newStudentObj)
}

getRemoveId(stdId : number){

  let getIndex = this.studArr.findIndex(s => s.id === stdId);
  this.studArr.splice(getIndex,1)

}

getEditStudentObj(editStudentObj : Istudent){
  this.editObj = editStudentObj



}
getUpdatedObj(updatedObj : Istudent){
  let getIndex = this.studArr.findIndex(s =>s.id ===updatedObj.id);
  console.log(getIndex);
  
  this.studArr[getIndex] = updatedObj;
}




}



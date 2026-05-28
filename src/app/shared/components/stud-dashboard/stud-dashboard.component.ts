import { Component, OnInit } from '@angular/core';
import { Istudent } from '../../models/student';
import { SanckBarService } from '../../services/snackBar.service';

@Component({
  selector: 'app-stud-dashboard',
  templateUrl: './stud-dashboard.component.html',
  styleUrls: ['./stud-dashboard.component.scss']
})
export class StudDashboardComponent implements OnInit{

  constructor(private _snackBar : SanckBarService){}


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
  },
  {
    id: 3,
    name:'Suchita',
    age: 60,
    course:'java',
    city:'Nagpur'
  }
 
];

  
ngOnInit(): void {
  
}

getNewStudent(newStudentObj : Istudent){
this.studArr.unshift(newStudentObj);
this._snackBar.openSnackBar(`Student  Added Successfuly...!`)
}

getRemoveId(stdId : number){

  let getIndex = this.studArr.findIndex(s => s.id === stdId);
  this.studArr.splice(getIndex,1)
  this._snackBar.openSnackBar('Student Deleted Successfully..!')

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



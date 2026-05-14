import { Component, ElementRef, EventEmitter, Input, OnChanges, Output, SimpleChanges, ViewChild } from '@angular/core';
import { Istudent } from '../../models/student';
import { UpperCasePipe } from '@angular/common';

@Component({
  selector: 'app-stud-form',
  templateUrl: './stud-form.component.html',
  styleUrls: ['./stud-form.component.scss']
})
export class StudFormComponent implements OnChanges {

  isInEditMode: boolean = false;


  ngOnChanges(changes: SimpleChanges): void {

    if (!!changes['editObjPatch'].currentValue) {
      this.isInEditMode = true;
      this.stuName.nativeElement.value = this.editObjPatch.name;
      this.stuAge.nativeElement.value = this.editObjPatch.age;
      this.stuCourse.nativeElement.value = this.editObjPatch.course;
      this.stuCity.nativeElement.value = this.editObjPatch.city;
    }

  }

  @Input() editObjPatch!: Istudent;

  @ViewChild('stuName') stuName !: ElementRef;
  @ViewChild('stuAge') stuAge !: ElementRef;
  @ViewChild('stuCourse') stuCourse !: ElementRef;
  @ViewChild('stuCity') stuCity !: ElementRef;

  @Output() emitNewStudentObj: EventEmitter<Istudent> = new EventEmitter<Istudent>();
    @Output() emitUpadtedStd: EventEmitter<Istudent> = new EventEmitter<Istudent>();




  onAddStudent() {
    let NEW_STUDENT: Istudent = {
      id: Date.now(),
      name: this.stuName.nativeElement.value,
      age: this.stuAge.nativeElement.value,
      course: this.stuCourse.nativeElement.value,
      city: this.stuCity.nativeElement.value

    }
    console.log(NEW_STUDENT);
    this.emitNewStudentObj.emit(NEW_STUDENT)

  }

  onUpdateStudent() {


    let UPDATED_OBJ: Istudent = {

      id: this.editObjPatch.id,
      name: this.stuName.nativeElement.value,
      age: this.stuAge.nativeElement.value,
      course: this.stuCourse.nativeElement.value,
      city: this.stuCity.nativeElement.value,

    }

    console.log(UPDATED_OBJ);
    this.emitUpadtedStd.emit(UPDATED_OBJ);
     this.stuName.nativeElement.value='';
     this.stuAge.nativeElement.value='';
     this.stuCourse.nativeElement.value='';
      this.stuCity.nativeElement.value ='';

      this.isInEditMode=false

    
  }

}

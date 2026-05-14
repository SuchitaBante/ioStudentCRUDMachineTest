import { Component, EventEmitter, Input, Output } from '@angular/core';
import { Istudent } from '../../models/student';

@Component({
  selector: 'app-stud-list',
  templateUrl: './stud-list.component.html',
  styleUrls: ['./stud-list.component.scss']
})
export class StudListComponent {

  @Output() emitRemoveId: EventEmitter<number> = new EventEmitter<number>()
  @Output() emitEditStudent : EventEmitter<Istudent> = new EventEmitter<Istudent>();

  @Input() getAllStudent!: Istudent[];

  onRemoveStudent(stdId: number) {

    this.emitRemoveId.emit(stdId);


  }

  onEditStudent(editStudent:Istudent){

    this.emitEditStudent.emit(editStudent)
  }

}

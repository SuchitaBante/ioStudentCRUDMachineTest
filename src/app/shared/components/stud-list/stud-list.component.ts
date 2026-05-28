import { Component, EventEmitter, Input, Output } from '@angular/core';
import { Istudent } from '../../models/student';
import { MatDialog, MatDialogConfig } from '@angular/material/dialog';
import { GetConfiramtionComponent } from '../get-confiramtion/get-confiramtion.component';

@Component({
  selector: 'app-stud-list',
  templateUrl: './stud-list.component.html',
  styleUrls: ['./stud-list.component.scss']
})
export class StudListComponent {

  @Output() emitRemoveId: EventEmitter<number> = new EventEmitter<number>()
  @Output() emitEditStudent : EventEmitter<Istudent> = new EventEmitter<Istudent>();

  constructor(private _matDialog : MatDialog){}
  @Input() getAllStudent!: Istudent[];

  onRemoveStudent(removeId: number) {

    // this.emitRemoveId.emit(stdId);
    let config = new MatDialogConfig();
    config.width = '400px';
    config.disableClose = true;
    config.data = `Are you Sure to remove the todo with id ${removeId}..?`;
    let _matRef = this._matDialog.open(GetConfiramtionComponent,config);
    
    _matRef.afterClosed().subscribe(getConfirm =>{
      if(getConfirm=== true){
        this.emitRemoveId.emit(removeId)
      }
    })


  }

  onEditStudent(editStudent:Istudent){

    this.emitEditStudent.emit(editStudent)
  }

}

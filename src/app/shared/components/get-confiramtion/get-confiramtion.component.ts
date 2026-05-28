import { Component, Inject } from '@angular/core';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';

@Component({
  selector: 'app-get-confiramtion',
  templateUrl: './get-confiramtion.component.html',
  styleUrls: ['./get-confiramtion.component.scss']
})
export class GetConfiramtionComponent {
msg!: string
  constructor(private _matRef : MatDialogRef<GetConfiramtionComponent>,
    @Inject(MAT_DIALOG_DATA)data : string
  ){this.msg=data}


  onClose(flag : boolean){
    this._matRef.close(flag)
  }
}

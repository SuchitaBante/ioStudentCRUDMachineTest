import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import {MatDialogModule} from '@angular/material/dialog';

import { AppComponent } from './app.component';
import { StudFormComponent } from './shared/components/stud-form/stud-form.component';
import { StudListComponent } from './shared/components/stud-list/stud-list.component';
import { StudDashboardComponent } from './shared/components/stud-dashboard/stud-dashboard.component';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import {MatSnackBarModule} from '@angular/material/snack-bar';
import { GetConfiramtionComponent } from './shared/components/get-confiramtion/get-confiramtion.component';
import { MatButtonModule } from "@angular/material/button";

@NgModule({
  declarations: [
    AppComponent,
    StudFormComponent,
    StudListComponent,
    StudDashboardComponent,
    GetConfiramtionComponent
  ],
  imports: [
    BrowserModule,
    BrowserAnimationsModule,
    MatSnackBarModule,
    MatDialogModule,
    MatButtonModule
],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }

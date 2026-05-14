import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppComponent } from './app.component';
import { StudFormComponent } from './shared/components/stud-form/stud-form.component';
import { StudListComponent } from './shared/components/stud-list/stud-list.component';
import { StudDashboardComponent } from './shared/components/stud-dashboard/stud-dashboard.component';

@NgModule({
  declarations: [
    AppComponent,
    StudFormComponent,
    StudListComponent,
    StudDashboardComponent
  ],
  imports: [
    BrowserModule
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }

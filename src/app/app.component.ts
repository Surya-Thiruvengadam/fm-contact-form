import { Component, inject, OnInit } from '@angular/core';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatRadioButton, MatRadioGroup } from '@angular/material/radio';
import { MatCheckbox } from '@angular/material/checkbox';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators, FormControl } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import {
  MatDialog,
  MatDialogActions,
  MatDialogClose,
  MatDialogContent,
  MatDialogTitle,
} from '@angular/material/dialog';

@Component({
  selector: 'app-root',
  imports: [
    MatFormFieldModule, MatInputModule,
    MatRadioButton, MatCheckbox,
    MatRadioGroup, ReactiveFormsModule,
  ],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent implements OnInit {
  form: FormGroup
  readonly dialog = inject(MatDialog);
  readonly Fname = new FormControl('', [Validators.required])
  readonly Lname = new FormControl('', [Validators.required])
  readonly email = new FormControl('', [Validators.email, Validators.required])
  readonly Qtype = new FormControl('', [Validators.required])
  readonly message = new FormControl('', [Validators.required])
  readonly isConsent = new FormControl(true, [Validators.required, Validators.requiredTrue])


  constructor() {
    this.form = inject(FormBuilder).group({
      Fname: this.Fname,
      Lname: this.Lname,
      email: this.email,
      Qtype: this.Qtype,
      message: this.message,
      isConsent: this.isConsent
    })
  }

  onSubmit(event: Event) {
    event.preventDefault()
    this.Qtype.markAsDirty()
    if (this.form.valid) {
      this.dialog.open(Dialog).afterClosed().subscribe(()=>{
        console.log('Form is submitted')
      })
    }

  }

  print(data: any) {
    
  }

  ngOnInit(): void {
    
  }

}

@Component({
  selector: 'dialog',
  template: `
  <h2 mat-dialog-title>Message Sent!</h2>
<mat-dialog-content>Thanks for completing the form. We'll be in touch soon!</mat-dialog-content>
<mat-dialog-actions>
  <button mat-button mat-dialog-close>Close</button>
</mat-dialog-actions>`,
  imports: [MatDialogTitle, MatDialogContent, MatDialogActions, MatDialogClose, MatButtonModule],
})
export class Dialog { }

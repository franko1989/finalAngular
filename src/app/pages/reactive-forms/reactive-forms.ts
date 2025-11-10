import { JsonPipe, TitleCasePipe } from '@angular/common';
import { ChangeDetectionStrategy, Component, inject, OnInit, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';

@Component({
  selector: 'app-reactive-forms',
  standalone: true,
  imports: [ReactiveFormsModule,TitleCasePipe, JsonPipe],
  templateUrl: './reactive-forms.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ReactiveForms implements OnInit {
  
  public name=signal("carlos llapaco")
  
  private fb=inject(FormBuilder);

  public myform=this.fb.group({
    product: ['',[Validators.required,Validators.minLength(5)]],
    cuantity:[0,[Validators.required,Validators.min(3)]],
    existance:[0,[Validators.required,Validators.min(1)]]

  });

  ngOnInit(){
    console.log(this.name());
  }

}

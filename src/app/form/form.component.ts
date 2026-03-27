import { Component } from '@angular/core';
import { FormGroup,FormControl,Validators } from '@angular/forms';
@Component({
  selector: 'app-form',
  templateUrl: './form.component.html',
  styleUrls: ['./form.component.css']
})
export class FormComponent {
userForm = new FormGroup({
  name : new FormControl('',[Validators.required,Validators.minLength(3)]),
  email: new FormControl('',[Validators.required,Validators.email])
});
submitForm()
{
  console.log(this.userForm.value);
}
}

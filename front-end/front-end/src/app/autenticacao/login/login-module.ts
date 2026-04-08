import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { LoginRoutingModule } from './components/login-routing.module';
import { Login, LogarComponent } from './index';
import { ReactiveFormsModule } from '@angular/forms';

@NgModule({
  imports: [CommonModule, ReactiveFormsModule, LoginRoutingModule, Login, LogarComponent],
})
export class LoginModule {}

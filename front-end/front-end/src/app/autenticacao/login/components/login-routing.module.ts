import {NgModule} from '@angular/core';
import {RouterModule, Routes} from '@angular/router';
import {LogarComponent, Login} from './index';

export const LoginRoutes: Routes = [
  {path: 'login', component: LogarComponent, children: [
    {path: '', component: Login}
  ]}
];

@NgModule({
  imports: [RouterModule.forChild(LoginRoutes)],
  exports: [RouterModule]
})
export class LoginRoutingModule {}

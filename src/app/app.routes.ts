import { Routes } from '@angular/router';
import { ControlFlow } from './components/control-flow/control-flow';
import { Signal } from './components/signal/signal';
import { Attribute } from '@angular/core';
import { DataBinding } from './components/data-binding/data-binding';
import { NotFound } from './not-found/not-found';
import { Photos } from './components/photos/photos';
import { User } from './components/user/user';
import { Login } from './components/login/login';

export const routes: Routes = [
  {
    path: '',
    redirectTo: 'login',
    pathMatch: 'full',
  },
  {
    path: 'login',
    component: Login,
  },
  {
    path: 'controlflow',
    component: ControlFlow,
  },
  {
    path: 'data-binding',
    component: DataBinding,
  },
  {
    path: 'signal',
    component: Signal,
  },
  {
    path: 'user',
    component: User,
  },
  {
    path: 'photos',
    component: Photos,
  },
  {
    path: '**',
    component: NotFound,
  },
];

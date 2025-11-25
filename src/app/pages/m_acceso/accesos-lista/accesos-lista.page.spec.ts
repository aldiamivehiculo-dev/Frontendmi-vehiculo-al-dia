import { ComponentFixture, TestBed } from '@angular/core/testing';
import { AccesosListaPage } from './accesos-lista.page';

describe('AccesosListaPage', () => {
  let component: AccesosListaPage;
  let fixture: ComponentFixture<AccesosListaPage>;

  beforeEach(() => {
    fixture = TestBed.createComponent(AccesosListaPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

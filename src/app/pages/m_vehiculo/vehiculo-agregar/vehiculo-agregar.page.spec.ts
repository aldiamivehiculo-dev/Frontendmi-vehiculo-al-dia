import { ComponentFixture, TestBed } from '@angular/core/testing';
import { VehiculoAgregarPage } from './vehiculo-agregar.page';

describe('VehiculoAgregarPage', () => {
  let component: VehiculoAgregarPage;
  let fixture: ComponentFixture<VehiculoAgregarPage>;

  beforeEach(() => {
    fixture = TestBed.createComponent(VehiculoAgregarPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

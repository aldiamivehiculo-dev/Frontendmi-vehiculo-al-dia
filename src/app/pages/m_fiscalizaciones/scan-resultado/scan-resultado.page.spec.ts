import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ScanResultadoPage } from './scan-resultado.page';

describe('ScanResultadoPage', () => {
  let component: ScanResultadoPage;
  let fixture: ComponentFixture<ScanResultadoPage>;

  beforeEach(() => {
    fixture = TestBed.createComponent(ScanResultadoPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

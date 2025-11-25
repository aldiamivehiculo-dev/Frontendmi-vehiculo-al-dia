import { ComponentFixture, TestBed } from '@angular/core/testing';
import { QrPublicoPage } from './qr-publico.page';

describe('QrPublicoPage', () => {
  let component: QrPublicoPage;
  let fixture: ComponentFixture<QrPublicoPage>;

  beforeEach(() => {
    fixture = TestBed.createComponent(QrPublicoPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

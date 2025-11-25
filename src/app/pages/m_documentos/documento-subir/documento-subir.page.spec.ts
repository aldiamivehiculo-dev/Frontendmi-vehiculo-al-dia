import { ComponentFixture, TestBed } from '@angular/core/testing';
import { DocumentoSubirPage } from './documento-subir.page';

describe('DocumentoSubirPage', () => {
  let component: DocumentoSubirPage;
  let fixture: ComponentFixture<DocumentoSubirPage>;

  beforeEach(() => {
    fixture = TestBed.createComponent(DocumentoSubirPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

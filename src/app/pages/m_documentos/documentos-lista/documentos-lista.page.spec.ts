import { ComponentFixture, TestBed } from '@angular/core/testing';
import { DocumentosListaPage } from './documentos-lista.page';

describe('DocumentosListaPage', () => {
  let component: DocumentosListaPage;
  let fixture: ComponentFixture<DocumentosListaPage>;

  beforeEach(() => {
    fixture = TestBed.createComponent(DocumentosListaPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

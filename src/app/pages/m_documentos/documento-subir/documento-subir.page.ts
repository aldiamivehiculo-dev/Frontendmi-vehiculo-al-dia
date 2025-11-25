import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule, FormsModule } from '@angular/forms';
import { IonicModule, LoadingController, ToastController, AlertController } from '@ionic/angular';
import { CommonModule } from '@angular/common';
import { HttpClient } from '@angular/common/http';

@Component({
  standalone: true,
  selector: 'app-documento-subir',
  templateUrl: './documento-subir.page.html',
  styleUrls: ['./documento-subir.page.scss'],
  imports: [IonicModule, CommonModule, FormsModule, ReactiveFormsModule]
})
export class DocumentoSubirPage implements OnInit {

  form!: FormGroup;
  selectedFile: File | null = null;
  vehiculos: any[] = [];

  tipos = [
    { id: 'pc', nombre: 'Permiso de Circulación' },
    { id: 'so', nombre: 'SOAP' },
    { id: 'rt', nombre: 'Revisión Técnica' }
  ];

  constructor(
    private fb: FormBuilder,
    private http: HttpClient,
    private loadingCtrl: LoadingController,
    private toastCtrl: ToastController,
    private alertCtrl: AlertController
  ) {}

  ngOnInit() {

    this.form = this.fb.group({
      tipo: ['', Validators.required],
      vehiculo: ['', Validators.required],
      fecha_vencimiento: ['']
    });

    this.cargarVehiculos();
  }

  cargarVehiculos() {
    this.http.get<any[]>('http://localhost:8000/api/vehiculos/listar/')
    .subscribe(res => {
      this.vehiculos = res;
    });
  }

  onTipoChange() {
    const tipo = this.form.value.tipo;

    if (tipo === 'rt') {
      this.form.get('fecha_vencimiento')?.setValidators([Validators.required]);
    } else {
      this.form.get('fecha_vencimiento')?.clearValidators();
    }
    this.form.get('fecha_vencimiento')?.updateValueAndValidity();
  }

  onFileSelected(event: any) {
    this.selectedFile = event.target.files[0];
  }

  async subirDocumento() {

    if (!this.selectedFile) {
      this.mostrarAlerta("Debes seleccionar un archivo.");
      return;
    }

    if (this.form.invalid) {
      this.mostrarAlerta("Completa todos los campos obligatorios.");
      return;
    }

    const loading = await this.loadingCtrl.create({
      message: 'Subiendo documento...'
    });
    await loading.present();

    const formData = new FormData();
    formData.append("vehiculo", this.form.value.vehiculo);
    formData.append("tipo", this.form.value.tipo);
    formData.append("archivo", this.selectedFile);

    if (this.form.value.fecha_vencimiento) {
      formData.append("fecha_vencimiento", this.form.value.fecha_vencimiento);
    }

    this.http.post('http://localhost:8000/api/documentos/agregar/', formData)
    .subscribe({
      next: async () => {
        await loading.dismiss();
        this.mostrarToast("Documento subido exitosamente");
      },
      error: async (err: any) => {
        await loading.dismiss();
        const mensaje = err.error?.archivo || "Error al subir el documento.";
        this.mostrarAlerta(mensaje);
      }
    });
  }

  async mostrarToast(msg: string) {
    const toast = await this.toastCtrl.create({
      message: msg,
      duration: 2000,
      color: 'success'
    });
    toast.present();
  }

  async mostrarAlerta(msg: string) {
    const alert = await this.alertCtrl.create({
      header: 'Error',
      message: msg,
      buttons: ['OK']
    });
    alert.present();
  }
}

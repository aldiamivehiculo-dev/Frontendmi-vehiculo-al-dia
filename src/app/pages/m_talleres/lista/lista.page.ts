import { Component, OnInit, AfterViewInit, ElementRef, ViewChild } from '@angular/core';
import { IonicModule } from '@ionic/angular';
import { CommonModule } from '@angular/common';

declare var google: any;

@Component({
  selector: 'app-lista',
  templateUrl: './lista.page.html',
  styleUrls: ['./lista.page.scss'],
  standalone: true,
  imports: [IonicModule, CommonModule]
})
export class ListaPage implements OnInit, AfterViewInit {

  @ViewChild('sheet', { read: ElementRef }) sheetRef!: ElementRef<HTMLDivElement>;

  map: any;
  userMarker: any;
  precisionCircle: any;

  talleres: any[] = [];
  cargando = true;
  tallerSeleccionado: any = null;

  // bottom sheet
  isExpanded = false;
  private startY = 0;
  private currentY = 0;
  private moveY = 0;

  // alturas
  private collapsedTop = 0;
  private expandedTop = 0;

  ngOnInit() {}

  ngAfterViewInit() {
    this.setupSheetHeights();
    this.obtenerUbicacion();
  }

  // =====================================================
  // 📍 OBTENER UBICACIÓN CON MÁXIMA PRECISIÓN
  // =====================================================
  obtenerUbicacion() {
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        const lat = pos.coords.latitude;
        const lng = pos.coords.longitude;
        const accuracy = pos.coords.accuracy;

        this.cargarMapa(lat, lng, accuracy);
        this.buscarTalleres(lat, lng);
      },
      (err) => {
        console.error('Error ubicación', err);
        this.cargando = false;
      },
      {
        enableHighAccuracy: true,
        timeout: 15000,
        maximumAge: 0
      }
    );
  }

  // =====================================================
  // 🗺️ CARGAR MAPA + MARCADOR DE USUARIO + CÍRCULO
  // =====================================================
  cargarMapa(lat: number, lng: number, accuracy: number) {
    const mapEle = document.getElementById('map')!;

    this.map = new google.maps.Map(mapEle, {
      center: { lat, lng },
      zoom: 16,
      disableDefaultUI: false,
      gestureHandling: 'greedy'
    });

    // Marcador del usuario
    this.userMarker = new google.maps.Marker({
      position: { lat, lng },
      map: this.map,
      title: 'Tu ubicación',
      icon: {
        url: "https://maps.google.com/mapfiles/ms/icons/blue-dot.png",
        scaledSize: new google.maps.Size(45, 45)
      }
    });

    // Círculo de precisión
    this.precisionCircle = new google.maps.Circle({
      map: this.map,
      center: { lat, lng },
      radius: accuracy,
      fillColor: "#4285F4",
      fillOpacity: 0.15,
      strokeWeight: 0
    });
  }

  // =====================================================
  // 🔎 BUSCAR TALLERES (ORDENADOS POR DISTANCIA)
  // =====================================================
  buscarTalleres(lat: number, lng: number) {
    const service = new google.maps.places.PlacesService(this.map);

    const request = {
      location: { lat, lng },
      radius: 2500,
      keyword:
        "taller mecanico OR servicio automotriz OR automotriz OR mecanico OR vulcanizacion OR lubricentro OR car repair"
    };

    service.nearbySearch(request, (results: any[], status: any) => {
      this.cargando = false;

      if (status !== google.maps.places.PlacesServiceStatus.OK) {
        console.warn("NearbySearch sin resultados:", status);
        return;
      }

      // ✓ Calcular distancia
      results.forEach(r => {
        const dist = google.maps.geometry.spherical.computeDistanceBetween(
          new google.maps.LatLng(lat, lng),
          r.geometry.location
        );
        r.distancia = dist; // en metros
      });

      // ✓ Ordenar por distancia
      results.sort((a, b) => a.distancia - b.distancia);

      this.talleres = results;

      // ✓ Marcadores
      this.agregarMarcadores(results);
    });
  }

  // =====================================================
  // 📌 MARCADORES DEL MAPA
  // =====================================================
  agregarMarcadores(talleres: any[]) {
    talleres.forEach(t => {
      const marker = new google.maps.Marker({
        map: this.map,
        position: t.geometry.location,
        title: t.name
      });

      marker.addListener('click', () => {
        this.seleccionarTaller(t);
      });
    });
  }

  // =====================================================
  // 📌 ACCIONES DE TALLER
  // =====================================================
  seleccionarTaller(t: any) {
    this.tallerSeleccionado = t;
    this.centrarEnTaller(t);
    this.expandSheet();
  }

  centrarEnTaller(taller: any) {
    if (!this.map) return;
    this.map.panTo(taller.geometry.location);
    this.map.setZoom(17);
  }

  navegar(taller: any) {
    const lat = taller.geometry.location.lat();
    const lng = taller.geometry.location.lng();
    window.open(`https://www.google.com/maps/dir/?api=1&destination=${lat},${lng}`);
  }

  volverLista() {
    this.tallerSeleccionado = null;
    this.collapseSheet();
  }

  // =====================================================
  // 🔄 BOTONES EXTRA
  // =====================================================
  refrescarUbicacion() {
    this.obtenerUbicacion();
  }

  volverMiUbicacion() {
    if (!this.userMarker) return;

    const pos = this.userMarker.getPosition();
    this.map.panTo(pos);
    this.map.setZoom(17);
  }

  // =====================================================
  // BOTTOM SHEET
  // =====================================================
  setupSheetHeights() {
    const h = window.innerHeight;

    this.collapsedTop = h * 0.55;
    this.expandedTop = h * 0.30;

    this.setSheetTop(this.collapsedTop);
  }

  toggleSheet() {
    this.isExpanded ? this.collapseSheet() : this.expandSheet();
  }

  expandSheet() {
    this.isExpanded = true;
    this.setSheetTop(this.expandedTop);
  }

  collapseSheet() {
    this.isExpanded = false;
    this.setSheetTop(this.collapsedTop);
  }

  setSheetTop(top: number) {
    const sheet = this.sheetRef?.nativeElement;
    if (!sheet) return;

    top = Math.max(this.expandedTop, Math.min(top, this.collapsedTop));
    sheet.style.top = `${top}px`;
  }

  // =====================================================
  // GESTOS TOUCH (iOS / Android)
  // =====================================================
  onTouchStart(ev: TouchEvent) {
    this.startY = ev.touches[0].clientY;
    this.currentY = parseFloat(this.sheetRef.nativeElement.style.top || '0');
  }

  onTouchMove(ev: TouchEvent) {
    const y = ev.touches[0].clientY;
    this.moveY = y - this.startY;
    let newTop = this.currentY + this.moveY;

    newTop = Math.max(this.expandedTop, Math.min(newTop, this.collapsedTop));
    this.setSheetTop(newTop);
  }

  onTouchEnd() {
    const sheetTop = parseFloat(this.sheetRef.nativeElement.style.top || '0');
    const mid = (this.collapsedTop + this.expandedTop) / 2;

    if (sheetTop <= mid) this.expandSheet();
    else this.collapseSheet();

    this.startY = 0;
    this.moveY = 0;
  }
}

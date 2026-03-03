import { Component } from '@angular/core';
import { IonApp, IonRouterOutlet, IonMenu, IonHeader, IonToolbar, IonTitle, IonContent, IonList, IonItem, IonLabel, IonButton, IonButtons, IonMenuButton, IonMenuToggle } from '@ionic/angular/standalone';
import { RouterLink } from "@angular/router";

@Component({
  selector: 'app-root',
  templateUrl: 'app.component.html',
  imports: [IonHeader, IonApp, IonRouterOutlet, IonMenu, IonToolbar, IonTitle, IonContent, IonList, IonItem, IonLabel, IonButton, IonButtons, IonMenuButton, RouterLink, IonMenuToggle],
})
export class AppComponent {
  constructor() {}
}

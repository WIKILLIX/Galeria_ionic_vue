<template>
    <ion-page>
      <ion-tabs>
        <ion-router-outlet></ion-router-outlet>
        <ion-tab-bar slot="bottom">
          <ion-tab-button tab="inicio" href="/home/home">
            <ion-icon aria-hidden="true" :icon="home" />
            <ion-label>Inicio</ion-label>
          </ion-tab-button>
  
          <ion-tab-button tab="camara" href="/home/camera">
            <ion-icon aria-hidden="true" :icon="camera" />
            <ion-label>Camara</ion-label>
          </ion-tab-button>
  
          <ion-tab-button tab="galeria" href="/home/gallery">
            <ion-icon aria-hidden="true" :icon="images" />
            <ion-label>Galeria</ion-label>
          </ion-tab-button>
        </ion-tab-bar>
      </ion-tabs>
    </ion-page>
  </template>
  
  <script setup lang="ts">
  import { images, camera, home } from 'ionicons/icons';
  import { IonTabBar, IonTabButton, IonTabs, IonLabel, IonIcon, IonPage, IonRouterOutlet } from '@ionic/vue';
  
  </script>
  
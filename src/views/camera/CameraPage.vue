<template>
    <ion-page>
      <ion-header>
        <ion-toolbar>
          <ion-title>Camara</ion-title>
        </ion-toolbar>
      </ion-header>
      <ion-content :fullscreen="true">
        <ion-header collapse="condense">
          <ion-toolbar>
            <ion-title size="large">Camara</ion-title>
          </ion-toolbar>
        </ion-header>
  
        
      </ion-content>
      <ion-content :fullscreen="true">
        <ion-fab vertical="bottom" horizontal="center" slot="fixed">
          <ion-fab-button @click="takePhoto()">
            <ion-icon :icon="camera"></ion-icon>
          </ion-fab-button>
        </ion-fab>
      </ion-content>
    </ion-page>
  </template>
  
  <script setup lang="ts">
  
  import { camera } from 'ionicons/icons';
  import { usePhotoGallery } from '@/composables/usePhotoGallery';
  import {
    IonPage,
    IonHeader,
    IonFab,
    IonFabButton,
    IonIcon,
    IonToolbar,
    IonTitle,
    IonContent,
  } from '@ionic/vue';
  
  const { takePhoto } = usePhotoGallery();
  
  </script>
  
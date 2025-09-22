<template>
    <ion-page>
        <ion-img :src="imagePath" alt="Imagen de inicio"></ion-img>
    </ion-page>
</template>

<script setup lang="ts">

import { IonPage, IonImg } from '@ionic/vue';
import imageSrc from '/public/image_1.jpg';

const imagePath = imageSrc;
</script>
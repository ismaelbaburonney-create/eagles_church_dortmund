import {GALLERY_CONFIG, GalleryConfig} from 'ng-gallery';
import {bootstrapApplication, BrowserModule} from '@angular/platform-browser';
import { appConfig } from './app/app.config';
import { AppComponent } from './app/app.component';
import {BrowserAnimationsModule, provideAnimations} from '@angular/platform-browser/animations';
import { initializeApp, provideFirebaseApp } from '@angular/fire/app';
import { getAuth, provideAuth } from '@angular/fire/auth';
import { getFirestore, provideFirestore } from '@angular/fire/firestore';
import {AngularFireModule} from '@angular/fire/compat';
import {importProvidersFrom} from '@angular/core';
import {AngularFireAuthModule} from '@angular/fire/compat/auth';
import {AngularFirestoreModule} from '@angular/fire/compat/firestore';
import {getStorage, provideStorage} from '@angular/fire/storage';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';

const firebaseConfig = {
  apiKey: "AIzaSyA-mclQYlGeyJBcW31QSM_wh0kj4p7GSkM",
  authDomain: "eagles-internation-dortmund.firebaseapp.com",
  projectId: "eagles-internation-dortmund",
  storageBucket: "eagles-internation-dortmund.firebasestorage.app",
  messagingSenderId: "806778947447",
  appId: "1:806778947447:web:d2e9c80399a3a211e20372",
  measurementId: "G-L7XJSCVB83"
};

bootstrapApplication(AppComponent, {
  providers: [
    provideAnimations(),
    ...(appConfig.providers || []),
    importProvidersFrom(
      BrowserModule,
      BrowserAnimationsModule,
      AngularFireModule.initializeApp(firebaseConfig),
      AngularFireAuthModule,
      AngularFirestoreModule
    ),
    provideAuth(() => getAuth()),
    provideFirestore(() => getFirestore()),
    provideStorage(() => getStorage()),  // ✅ This was missing
    {
      provide: GALLERY_CONFIG,
      useValue: {
        autoHeight: true,
        imageSize: 'cover'
      } as GalleryConfig
    }, provideFirebaseApp(() => initializeApp(firebaseConfig)), provideAuth(() => getAuth()), provideFirestore(() => getFirestore())
  ]
}).catch(err => console.error(err));

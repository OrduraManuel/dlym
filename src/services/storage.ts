import { storage } from '@/services/config';
import {
  ref as storageRefFn,
  uploadBytesResumable,
  getDownloadURL,
  UploadTask,
  UploadTaskSnapshot,
  StorageReference
} from 'firebase/storage';

// ⚠️ Questo oggetto `file` va fornito da input o parametro
const file: File = new File(['contenuto di esempio'], 'rivers.jpg');

// Crea riferimento alla posizione nel bucket
const storageRef: StorageReference = storageRefFn(storage, 'images/rivers.jpg');

// Avvia upload
const uploadTask: UploadTask = uploadBytesResumable(storageRef, file);

// Listener per monitorare lo stato dell'upload
uploadTask.on(
  'state_changed',

  // 1. Progresso
  (snapshot: UploadTaskSnapshot) => {
    const progress: number = (snapshot.bytesTransferred / snapshot.totalBytes) * 100;
    console.log(`Upload is ${progress.toFixed(2)}% done`);

    switch (snapshot.state) {
      case 'paused':
        console.log('Upload is paused');
        break;
      case 'running':
        console.log('Upload is running');
        break;
    }
  },

  // 2. Gestione errori
  (error: unknown) => {
    if (error instanceof Error) {
      console.error('Upload failed:', error.message);
    } else {
      console.error('Unknown upload error:', error);
    }
  },

  // 3. Completamento
  () => {
    getDownloadURL(uploadTask.snapshot.ref)
      .then((downloadURL: string) => {
        console.log('File available at:', downloadURL);
      })
      .catch((err: unknown) => {
        console.error('Failed to get download URL:', err);
      });
  }
);

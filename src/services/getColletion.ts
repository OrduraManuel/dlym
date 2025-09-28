import { ref, watchEffect } from 'vue';
import type { Ref } from 'vue';

// Firebase imports
import { db } from '@/services/config';
import {
  collection,
  onSnapshot,
  DocumentData,
  QuerySnapshot,
  QueryDocumentSnapshot
} from 'firebase/firestore';

// Funzione generica per recuperare una collezione in tempo reale
const getCollection = <T extends DocumentData>(collectionName: string): { documents: Ref<T[] | null> } => {
  const documents: Ref<T[] | null> = ref(null);

  // Riferimento alla collezione
  const colRef = collection(db, collectionName);

  const unsub = onSnapshot(colRef, (snapshot: QuerySnapshot<T>) => {
    const results: T[] = [];
    snapshot.docs.forEach((doc: QueryDocumentSnapshot<T>) => {
      results.push({ ...doc.data(), id: doc.id } as T);
    });
    documents.value = results;
  });

  watchEffect((onInvalidate) => {
    onInvalidate(() => unsub());
  });

  return { documents };
};

export default getCollection;

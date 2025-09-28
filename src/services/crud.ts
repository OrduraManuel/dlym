
import { db } from '@/services/config';
import {
  collection,
  getDocs,
  getDoc,
  doc,
  addDoc,
  deleteDoc,
  updateDoc,
  limit,
  query,
  orderBy,
  startAfter,
  endBefore,
  type DocumentData,
  QueryDocumentSnapshot
} from "firebase/firestore";

//POST
/**
 * @author dd
 * @description post
 * @param {*} collectionRef 
 * @param {string} obj 
 * @returns array of string
 */


// Tipo base generico per gli oggetti Firestore
export interface FirestoreItem {
  id?: string;
  [key: string]: any;
}

// CREATE
export const create = async <T extends FirestoreItem>(
  collectionRef: string,
  obj: T
): Promise<void> => {
  await addDoc(collection(db, collectionRef), obj);
};

// GET by ID
export const get = async <T = FirestoreItem>(
  collectionRef: string,
  id: string
): Promise<T | undefined> => {
  const docRef = doc(db, collectionRef, id);
  const docSnap = await getDoc(docRef);
  if (docSnap.exists()) {
    return docSnap.data() as T;
  } else {
    console.warn("No such document!");
    return undefined;
  }
};

// UPDATE
export const update = async <T extends FirestoreItem>(
  collectionRef: string,
  id: string,
  item: T
): Promise<void> => {
  const itemRef = doc(db, collectionRef, id);
  await updateDoc(itemRef, item);
};

// DELETE
export const remove = async (
  collectionRef: string,
  id: string
): Promise<void> => {
  await deleteDoc(doc(db, collectionRef, id));
};

// SEARCH con orderBy
export const search = async <T = FirestoreItem>(
  collectionRef: string,
  orderField: string
): Promise<T[]> => {
  const arr: T[] = [];
  const q = query(collection(db, collectionRef), orderBy(orderField));
  const snapshot = await getDocs(q);
  snapshot.forEach((doc: QueryDocumentSnapshot<DocumentData>) => {
    arr.push({ id: doc.id, ...doc.data() } as T);
  });
  return arr;
};

// GET paginato (prima pagina)
export const getLimited = async <T = FirestoreItem>(
  collectionRef: string,
  page: number,
  orderField: string
): Promise<{
  arrLimited: T[];
  firstVisible: QueryDocumentSnapshot<DocumentData>;
  lastVisible: QueryDocumentSnapshot<DocumentData>;
}> => {
  const arrLimited: T[] = [];
  const q = query(collection(db, collectionRef), orderBy(orderField), limit(page));
  const snapshot = await getDocs(q);
  snapshot.forEach((doc: QueryDocumentSnapshot<DocumentData>) => {
    arrLimited.push({ id: doc.id, ...doc.data() } as T);
  });
  return {
    arrLimited,
    firstVisible: snapshot.docs[0],
    lastVisible: snapshot.docs[snapshot.docs.length - 1]
  };
};

// GET pagina successiva
export const getNext = async <T = FirestoreItem>(
  collectionRef: string,
  page: number,
  orderField: string,
  last: QueryDocumentSnapshot<DocumentData>
): Promise<{
  arrLimited: T[];
  firstVisible: QueryDocumentSnapshot<DocumentData>;
  lastVisible: QueryDocumentSnapshot<DocumentData>;
}> => {
  const arrLimited: T[] = [];
  const q = query(
    collection(db, collectionRef),
    orderBy(orderField),
    startAfter(last),
    limit(page)
  );
  const snapshot = await getDocs(q);
  snapshot.forEach((doc: QueryDocumentSnapshot<DocumentData>) => {
    arrLimited.push({ id: doc.id, ...doc.data() } as T);
  });
  return {
    arrLimited,
    firstVisible: snapshot.docs[0],
    lastVisible: snapshot.docs[snapshot.docs.length - 1]
  };
};

// GET pagina precedente
export const getPrev = async <T = FirestoreItem>(
  collectionRef: string,
  page: number,
  orderField: string,
  first: QueryDocumentSnapshot<DocumentData>
): Promise<{
  arrLimited: T[];
  firstVisible: QueryDocumentSnapshot<DocumentData>;
  lastVisible: QueryDocumentSnapshot<DocumentData>;
}> => {
  const arrLimited: T[] = [];
  const q = query(
    collection(db, collectionRef),
    orderBy(orderField),
    endBefore(first),
    limit(page)
  );
  const snapshot = await getDocs(q);
  snapshot.forEach((doc: QueryDocumentSnapshot<DocumentData>) => {
    arrLimited.push({ id: doc.id, ...doc.data() } as T);
  });
  return {
    arrLimited,
    firstVisible: snapshot.docs[0],
    lastVisible: snapshot.docs[snapshot.docs.length - 1]
  };
};




import {
  collection,
  addDoc,
  updateDoc,
  deleteDoc,
  doc,
  getDocs,
  query,
  orderBy,
  Timestamp,
  onSnapshot,
} from 'firebase/firestore';
import { db } from './firebase';
import type { Lead, NewLead } from '../types/lead';

const COLLECTION_NAME = 'leads';

const ensureDb = () => {
  if (!db) {
    throw new Error('Firebase is not initialized. Please configure Firebase credentials.');
  }
  return db;
};

export const leadService = {
  async getAll(): Promise<Lead[]> {
    const firestore = ensureDb();
    const q = query(collection(firestore, COLLECTION_NAME), orderBy('createdAt', 'desc'));
    const snapshot = await getDocs(q);
    return snapshot.docs.map(doc => ({
      id: doc.id,
      ...doc.data(),
      createdAt: doc.data().createdAt?.toDate() || new Date(),
      updatedAt: doc.data().updatedAt?.toDate() || new Date(),
    })) as Lead[];
  },

  subscribeToLeads(callback: (leads: Lead[]) => void): () => void {
    const firestore = ensureDb();
    const q = query(collection(firestore, COLLECTION_NAME), orderBy('createdAt', 'desc'));
    return onSnapshot(q, (snapshot) => {
      const leads = snapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data(),
        createdAt: doc.data().createdAt?.toDate() || new Date(),
        updatedAt: doc.data().updatedAt?.toDate() || new Date(),
      })) as Lead[];
      callback(leads);
    });
  },

  async create(lead: NewLead): Promise<string> {
    const firestore = ensureDb();
    const now = Timestamp.now();
    const docRef = await addDoc(collection(firestore, COLLECTION_NAME), {
      ...lead,
      createdAt: now,
      updatedAt: now,
    });
    return docRef.id;
  },

  async update(id: string, updates: Partial<NewLead>): Promise<void> {
    const firestore = ensureDb();
    const docRef = doc(firestore, COLLECTION_NAME, id);
    await updateDoc(docRef, {
      ...updates,
      updatedAt: Timestamp.now(),
    });
  },

  async delete(id: string): Promise<void> {
    const firestore = ensureDb();
    await deleteDoc(doc(firestore, COLLECTION_NAME, id));
  },
};

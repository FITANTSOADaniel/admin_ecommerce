import { doc, addDoc, getDoc,getDocs , updateDoc, deleteDoc, collection, onSnapshot } from "firebase/firestore";

import { db } from "./firebase_config";

export async function getData(collectionName) {
  try {
    const querySnapshot = await getDocs(collection(db, collectionName));
    return querySnapshot.docs.map(d => ({
      id: d.id,
      ...d.data(),
    }));
  } catch (error) {
    console.error("Erreur Firestore :", error);
    return [];
  }
}


export async function getDataById(collectionName, id) {
  try {
    const docRef = doc(db, collectionName, id);
    const docSnap = await getDoc(docRef);
    
    if (docSnap.exists()) {
      return {
        id: docSnap.id,
        ...docSnap.data()
      };
    } else {
      console.log("Aucun document trouvé avec l'ID:", id);
      return null;
    }
  } catch (error) {
    console.error("Erreur Firestore:", error);
    return null;
  }}

export function listenData(collectionName, callback) {
  const colRef = collection(db, collectionName);

  const unsubscribe = onSnapshot(colRef, (snapshot) => {
    const data = snapshot.docs.map(d => ({
      id: d.id,
      ...d.data(),
    }));
    callback(data);
  });

  return unsubscribe;
}

export async function addData(collectionName, data) {
  try {
    await addDoc(collection(db, collectionName), data);
    console.log("Document ajouté !");
  } catch (error) {
    console.error("Erreur d'ajout :", error);
  }
}

export async function updateData(collectionName, id, data) {
  try {
    const docRef = doc(db, collectionName, id);
    await updateDoc(docRef, data);
    console.log("Document mis à jour !");
  } catch (error) {
    console.error("Erreur de mise à jour :", error);
  }
}

export async function deleteData(collectionName, id) {
  try {
    const docRef = doc(db, collectionName, id);
    await deleteDoc(docRef);
    console.log("Document supprimé !");
  } catch (error) {
    console.error("Erreur de suppression :", error);
  }
}
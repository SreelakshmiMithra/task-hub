import { db } from "../firebase/firebase.config";
import { collection, addDoc, getDocs, updateDoc, deleteDoc, doc } from "firebase/firestore";

const todosCollection = collection(db, "todos");

export const getTodos = async () => {
  const snapshot = await getDocs(todosCollection);
  return snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
};

export const addTodo = async (todo) => addDoc(todosCollection, todo);
export const updateTodo = async (id, data) => updateDoc(doc(db, "todos", id), data);
export const deleteTodo = async (id) => deleteDoc(doc(db, "todos", id));

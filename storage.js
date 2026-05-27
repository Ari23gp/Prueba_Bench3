import { initialPosts } from './data.js';
import { USE_FIREBASE, firebaseConfig } from './firebase.js';

const LOCAL_KEY = 'benchmark_posts_v2';

async function firebaseHelpers() {
  if (!USE_FIREBASE) return null;
  const { initializeApp } = await import('https://www.gstatic.com/firebasejs/10.12.5/firebase-app.js');
  const { getFirestore, collection, addDoc, getDocs, deleteDoc, doc, serverTimestamp } = await import('https://www.gstatic.com/firebasejs/10.12.5/firebase-firestore.js');
  const app = initializeApp(firebaseConfig);
  const db = getFirestore(app);
  return { db, collection, addDoc, getDocs, deleteDoc, doc, serverTimestamp };
}

export async function getPosts() {
  const fb = await firebaseHelpers();
  if (fb) {
    const snap = await fb.getDocs(fb.collection(fb.db, 'posts'));
    const online = snap.docs.map(d => ({ id: d.id, ...d.data() }));
    return [...initialPosts, ...online];
  }
  const saved = JSON.parse(localStorage.getItem(LOCAL_KEY) || '[]');
  return [...initialPosts, ...saved];
}

export async function addPost(post) {
  const fb = await firebaseHelpers();
  if (fb) {
    await fb.addDoc(fb.collection(fb.db, 'posts'), { ...post, createdAt: fb.serverTimestamp() });
    return;
  }
  const saved = JSON.parse(localStorage.getItem(LOCAL_KEY) || '[]');
  saved.push({ ...post, id: crypto.randomUUID(), source: 'Panel admin' });
  localStorage.setItem(LOCAL_KEY, JSON.stringify(saved));
}

export async function deleteLocalPost(id) {
  const saved = JSON.parse(localStorage.getItem(LOCAL_KEY) || '[]');
  localStorage.setItem(LOCAL_KEY, JSON.stringify(saved.filter(p => p.id !== id)));
}

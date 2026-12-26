import { initializeTestEnvironment, assertSucceeds, assertFails } from '@firebase/rules-unit-testing';
import { doc, getDoc, setDoc, updateDoc, deleteDoc, collection, addDoc } from 'firebase/firestore';
import fs from 'node:fs';

const PROJECT_ID = 'campusfind-7a340';
const firestoreRules = fs.readFileSync(new URL('../firestore.rules', import.meta.url), 'utf8');

const testEnv = await initializeTestEnvironment({
  projectId: PROJECT_ID,
  firestore: { rules: firestoreRules, host: '127.0.0.1', port: 8080 },
});

let passed = 0;
let failed = 0;

async function check(name, fn) {
  try {
    await fn();
    console.log(`PASS: ${name}`);
    passed++;
  } catch (err) {
    console.error(`FAIL: ${name}`, err);
    failed++;
  }
}

await testEnv.withSecurityRulesDisabled(async (ctx) => {
  const db = ctx.firestore();
  await setDoc(doc(db, 'items', 'item-alice'), { title: 'Keys', userId: 'alice', type: 'lost' });
  await setDoc(doc(db, 'users', 'alice'), { uid: 'alice', displayName: 'Alice' });
  await setDoc(doc(db, 'conversations', 'alice_bob'), { id: 'alice_bob', participants: ['alice', 'bob'] });
  await setDoc(doc(db, 'conversations/alice_bob/messages', 'msg-1'), { senderId: 'alice', recipientId: 'bob', text: 'Hi' });
});

const unauthDb = testEnv.unauthenticatedContext().firestore();
const aliceDb = testEnv.authenticatedContext('alice').firestore();
const bobDb = testEnv.authenticatedContext('bob').firestore();
const charlieDb = testEnv.authenticatedContext('charlie').firestore();

// Items
await check('unauth can read items', () => assertSucceeds(getDoc(doc(unauthDb, 'items', 'item-alice'))));
await check('unauth cannot create item', () => assertFails(addDoc(collection(unauthDb, 'items'), { title: 'X', userId: 'anon' })));
await check('unauth cannot delete item', () => assertFails(deleteDoc(doc(unauthDb, 'items', 'item-alice'))));
await check('alice can create own item', () => assertSucceeds(addDoc(collection(aliceDb, 'items'), { title: 'Bag', userId: 'alice' })));
await check('alice cannot create item as bob', () => assertFails(addDoc(collection(aliceDb, 'items'), { title: 'Bag', userId: 'bob' })));
await check('bob cannot update alice item', () => assertFails(updateDoc(doc(bobDb, 'items', 'item-alice'), { title: 'Hacked' })));
await check('bob cannot delete alice item', () => assertFails(deleteDoc(doc(bobDb, 'items', 'item-alice'))));
await check('alice can update own item', () => assertSucceeds(updateDoc(doc(aliceDb, 'items', 'item-alice'), { title: 'Car Keys' })));
await check('alice cannot reassign item userId', () => assertFails(updateDoc(doc(aliceDb, 'items', 'item-alice'), { userId: 'bob' })));

// Users
await check('unauth cannot read user profile', () => assertFails(getDoc(doc(unauthDb, 'users', 'alice'))));
await check('bob can read alice profile', () => assertSucceeds(getDoc(doc(bobDb, 'users', 'alice'))));
await check('bob cannot write alice profile', () => assertFails(updateDoc(doc(bobDb, 'users', 'alice'), { displayName: 'Hacked' })));
await check('alice can update own profile', () => assertSucceeds(updateDoc(doc(aliceDb, 'users', 'alice'), { displayName: 'Alice A.' })));

// Conversations & messages
await check('unauth cannot read conversation', () => assertFails(getDoc(doc(unauthDb, 'conversations', 'alice_bob'))));
await check('charlie cannot read alice_bob conversation', () => assertFails(getDoc(doc(charlieDb, 'conversations', 'alice_bob'))));
await check('alice can read non-existent convo before creating', () => assertSucceeds(getDoc(doc(aliceDb, 'conversations', 'alice_charlie'))));
await check('bob can read alice_bob conversation', () => assertSucceeds(getDoc(doc(bobDb, 'conversations', 'alice_bob'))));
await check('charlie cannot read alice_bob messages', () => assertFails(getDoc(doc(charlieDb, 'conversations/alice_bob/messages', 'msg-1'))));
await check('charlie cannot send message to alice_bob', () => assertFails(addDoc(collection(charlieDb, 'conversations/alice_bob/messages'), { senderId: 'charlie', text: 'spam' })));
await check('alice cannot spoof bob senderId', () => assertFails(addDoc(collection(aliceDb, 'conversations/alice_bob/messages'), { senderId: 'bob', text: 'spoof' })));
await check('bob can send message as bob', () => assertSucceeds(addDoc(collection(bobDb, 'conversations/alice_bob/messages'), { senderId: 'bob', recipientId: 'alice', text: 'Found it' })));

await testEnv.cleanup();
console.log(`\nSummary: ${passed} passed, ${failed} failed`);
if (failed > 0) process.exit(1);

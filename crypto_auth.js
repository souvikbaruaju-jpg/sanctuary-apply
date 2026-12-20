// SanctuaryApply — Zero-Knowledge Multi-User Encrypted Account Engine
// Standards: OWASP 2026 PBKDF2-HMAC-SHA256 (600,000 iterations) + AES-256-GCM (96-bit IV, 128-bit auth tag)
// Architecture: 100% Client-Side Native C++ Web Crypto API. Zero servers. Non-exportable CryptoKey in RAM only.

window.SanctuaryCrypto = (function() {
  const ACCOUNTS_INDEX_KEY = 'sanctuary_zk_accounts_index_v2';
  const VAULT_PREFIX = 'sanctuary_zk_vault_v2_';
  const PBKDF2_ITERS = 600000;

  let activeUser = null;        // username string or '__guest__'
  let activeCryptoKey = null;   // non-exportable CryptoKey held strictly in RAM while unlocked
  let activeSaltB64 = null;

  function bufToB64(buf) {
    const bytes = new Uint8Array(buf);
    let bin = '';
    for (let i = 0; i < bytes.length; i++) bin += String.fromCharCode(bytes[i]);
    return btoa(bin);
  }
  function b64ToBuf(b64) {
    const bin = atob(b64);
    const bytes = new Uint8Array(bin.length);
    for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
    return bytes;
  }

  function hasWebCrypto() {
    return Boolean(window.crypto && window.crypto.subtle);
  }

  async function deriveAesKey(passphrase, saltUint8, iterations = PBKDF2_ITERS) {
    const enc = new TextEncoder();
    const rawBytes = enc.encode(passphrase);
    const keyMat = await window.crypto.subtle.importKey('raw', rawBytes, { name: 'PBKDF2' }, false, ['deriveKey']);
    const aesKey = await window.crypto.subtle.deriveKey(
      { name: 'PBKDF2', salt: saltUint8, iterations, hash: 'SHA-256' },
      keyMat,
      { name: 'AES-GCM', length: 256 },
      false, // Non-exportable! Scripts cannot read raw key bytes.
      ['encrypt', 'decrypt']
    );
    // Actively zero raw passphrase buffer
    window.crypto.getRandomValues(rawBytes);
    return aesKey;
  }

  async function encryptObject(obj, cryptoKey, saltB64) {
    const enc = new TextEncoder();
    const iv = window.crypto.getRandomValues(new Uint8Array(12)); // 96-bit unique IV every save
    const plainBytes = enc.encode(JSON.stringify(obj));
    const cipherBuf = await window.crypto.subtle.encrypt({ name: 'AES-GCM', iv, tagLength: 128 }, cryptoKey, plainBytes);
    window.crypto.getRandomValues(plainBytes);
    return {
      v: 2,
      alg: 'AES-256-GCM',
      kdf: 'PBKDF2-SHA256',
      iters: PBKDF2_ITERS,
      salt: saltB64,
      iv: bufToB64(iv),
      ct: bufToB64(cipherBuf),
      updatedAt: new Date().toISOString()
    };
  }

  async function decryptObject(envelope, passphrase) {
    const salt = b64ToBuf(envelope.salt);
    const iv = b64ToBuf(envelope.iv);
    const ct = b64ToBuf(envelope.ct);
    const key = await deriveAesKey(passphrase, salt, envelope.iters || PBKDF2_ITERS);
    const plainBuf = await window.crypto.subtle.decrypt({ name: 'AES-GCM', iv, tagLength: 128 }, key, ct);
    const text = new TextDecoder().decode(plainBuf);
    return { data: JSON.parse(text), key, saltB64: envelope.salt };
  }

  function listAccounts() {
    try { return JSON.parse(localStorage.getItem(ACCOUNTS_INDEX_KEY) || '[]'); } catch (e) { return []; }
  }
  function saveAccountIndex(list) {
    localStorage.setItem(ACCOUNTS_INDEX_KEY, JSON.stringify(list));
  }
  function normalizeUser(u) {
    return (u || '').trim().toLowerCase().replace(/[^a-z0-9._-]/g, '');
  }

  async function createAccount(username, passphrase, initialStoreObj) {
    if (!hasWebCrypto()) throw new Error('Web Crypto requires HTTPS or localhost.');
    const clean = normalizeUser(username);
    if (clean.length < 2) throw new Error('Choose a username with at least 2 characters.');
    if ((passphrase || '').length < 6) throw new Error('Choose a passphrase of at least 6 characters for strong AES-256 protection.');
    const accounts = listAccounts();
    if (accounts.some(a => a.username === clean)) throw new Error('That account name already exists on this browser. Sign in instead!');

    const salt = window.crypto.getRandomValues(new Uint8Array(16));
    const saltB64 = bufToB64(salt);
    const key = await deriveAesKey(passphrase, salt, PBKDF2_ITERS);
    const env = await encryptObject(initialStoreObj, key, saltB64);

    localStorage.setItem(VAULT_PREFIX + clean, JSON.stringify(env));
    accounts.push({ username: clean, displayName: username.trim(), createdAt: new Date().toISOString() });
    saveAccountIndex(accounts);

    activeUser = clean;
    activeCryptoKey = key;
    activeSaltB64 = saltB64;
    return clean;
  }

  async function unlockAccount(username, passphrase) {
    if (!hasWebCrypto()) throw new Error('Web Crypto requires HTTPS or localhost.');
    const clean = normalizeUser(username);
    const raw = localStorage.getItem(VAULT_PREFIX + clean);
    if (!raw) throw new Error('Account not found on this device.');
    try {
      const env = JSON.parse(raw);
      const res = await decryptObject(env, passphrase);
      activeUser = clean;
      activeCryptoKey = res.key;
      activeSaltB64 = res.saltB64;
      return res.data;
    } catch (e) {
      throw new Error('Incorrect passphrase (AES-256-GCM verification failed). Zero data decrypted.');
    }
  }

  async function saveActiveVault(storeObj) {
    if (!activeUser || activeUser === '__guest__' || !activeCryptoKey) return false;
    const env = await encryptObject(storeObj, activeCryptoKey, activeSaltB64);
    localStorage.setItem(VAULT_PREFIX + activeUser, JSON.stringify(env));
    return true;
  }

  async function exportEncryptedFile(storeObj) {
    if (activeUser && activeUser !== '__guest__' && activeCryptoKey) {
      const env = await encryptObject(storeObj, activeCryptoKey, activeSaltB64);
      return JSON.stringify({ sanctuaryEncryptedVault: true, username: activeUser, envelope: env }, null, 2);
    }
    return null;
  }

  async function importEncryptedFile(fileText, passphrase) {
    const parsed = JSON.parse(fileText);
    if (!parsed.sanctuaryEncryptedVault || !parsed.envelope) throw new Error('Not a valid .sanctuary encrypted file.');
    const res = await decryptObject(parsed.envelope, passphrase);
    return { username: parsed.username || 'restored_user', data: res.data, key: res.key, saltB64: res.saltB64, envelope: parsed.envelope };
  }

  function lockNow() {
    activeUser = null;
    activeCryptoKey = null;
    activeSaltB64 = null;
  }

  function shredAccount(username) {
    const clean = normalizeUser(username);
    localStorage.removeItem(VAULT_PREFIX + clean);
    const next = listAccounts().filter(a => a.username !== clean);
    saveAccountIndex(next);
    if (activeUser === clean) lockNow();
  }

  function setGuestMode() {
    activeUser = '__guest__';
    activeCryptoKey = null;
    activeSaltB64 = null;
  }

  async function getEncryptedEnvelope(storeObj) {
    if (!activeUser || activeUser === '__guest__' || !activeCryptoKey) return null;
    const env = await encryptObject(storeObj, activeCryptoKey, activeSaltB64);
    return { sanctuaryEncryptedVault: true, username: activeUser, envelope: env };
  }

  async function tryDecryptEnvelopeWithCurrentKey(wrappedObj) {
    if (!activeCryptoKey || !wrappedObj || !wrappedObj.envelope) return null;
    // Note: if salt differs on another device, unlock with passphrase; if same key/salt, decrypt directly
    const env = wrappedObj.envelope;
    if (env.salt !== activeSaltB64) return null;
    const iv = b64ToBuf(env.iv);
    const ct = b64ToBuf(env.ct);
    const plainBuf = await window.crypto.subtle.decrypt({ name: 'AES-GCM', iv, tagLength: 128 }, activeCryptoKey, ct);
    return JSON.parse(new TextDecoder().decode(plainBuf));
  }

  async function unlockRemoteEnvelope(wrappedObj, passphrase) {
    if (!wrappedObj || !wrappedObj.envelope) throw new Error('No cloud vault found.');
    const res = await decryptObject(wrappedObj.envelope, passphrase);
    const clean = normalizeUser(wrappedObj.username || 'synced_user');
    localStorage.setItem(VAULT_PREFIX + clean, JSON.stringify(wrappedObj.envelope));
    const accounts = listAccounts();
    if (!accounts.some(a => a.username === clean)) {
      accounts.push({ username: clean, displayName: clean, createdAt: new Date().toISOString() });
      saveAccountIndex(accounts);
    }
    activeUser = clean;
    activeCryptoKey = res.key;
    activeSaltB64 = res.saltB64;
    return { username: clean, data: res.data };
  }

  return {
    PBKDF2_ITERS,
    getEncryptedEnvelope,
    tryDecryptEnvelopeWithCurrentKey,
    unlockRemoteEnvelope,
    hasWebCrypto,
    listAccounts,
    createAccount,
    unlockAccount,
    saveActiveVault,
    exportEncryptedFile,
    importEncryptedFile,
    lockNow,
    shredAccount,
    setGuestMode,
    getActiveUser: () => activeUser,
    isEncryptedSession: () => Boolean(activeUser && activeUser !== '__guest__' && activeCryptoKey),
  };
})();

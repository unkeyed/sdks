import { describe, test } from "vitest";
import { createCache } from "../cache";
import { DefaultStatefulContext } from "../context";
import { Namespace } from "../namespace";
import type { Store } from "../stores";
import { MemoryStore } from "../stores/memory";
import { EncryptedStore, withEncryption } from "./encryption";

type User = {
  id: string;
  email: string;
};

test("encrypts and decrypts", async (t) => {
  const map = new Map();
  const memory: Store<"namespace", string> = new MemoryStore({ persistentMap: map });

  // generated with `openssl rand -base64 32`
  const encryptionKey = "gVXaB49mnCZILHqXNpZ/cH22TsYoM5QbzjX3Nu15lKo=";
  const encryptionMiddleware = await withEncryption(encryptionKey);
  const store = encryptionMiddleware.wrap(memory);

  const key = "key";
  const value = "value";

  await store.set("namespace", key, {
    value,
    freshUntil: Date.now() + 1000000,
    staleUntil: Date.now() + 100000000,
  });

  const res = await store.get("namespace", key);
  t.expect(res.err).not.toBeDefined();
  t.expect(res.val!.value).toEqual(value);
});

describe("rolling the encryption key", () => {
  test("causes cache misses, not errors", async (t) => {
    const map = new Map();
    const memory: Store<"namespace", string> = new MemoryStore({ persistentMap: map });

    // generated with `openssl rand -base64 32`
    const encryptionKey = "gVXaB49mnCZILHqXNpZ/cH22TsYoM5QbzjX3Nu15lKo=";
    const store = (await EncryptedStore.fromBase64Key(encryptionKey)).wrap(memory);

    const key = "key";
    const value = "value";

    await store.set("namespace", key, {
      value,
      freshUntil: Date.now() + 1000000,
      staleUntil: Date.now() + 100000000,
    });

    t.expect(map.size).toBe(1);

    const newEncryptionKey = "Rd1ghtfwkcdlj5Kq2IPdPwWGrCCOBU1q9W+8ipYo3P8=";
    const newStore = (await EncryptedStore.fromBase64Key(newEncryptionKey)).wrap(memory);

    // should miss the cache as the key has changed
    const res = await newStore.get("namespace", key);
    t.expect(res.err).not.toBeDefined();
    t.expect(res.val).not.toBeDefined();

    await newStore.set("namespace", key, {
      value,
      freshUntil: Date.now() + 1000000,
      staleUntil: Date.now() + 100000000,
    });

    t.expect(map.size).toBe(2);

    const res2 = await newStore.get("namespace", key);
    t.expect(res2.err).not.toBeDefined();
    t.expect(res2.val?.value).toBe(value);
  });
});

describe("entry objects", () => {
  // generated with `openssl rand -base64 32`
  const encryptionKey = "gVXaB49mnCZILHqXNpZ/cH22TsYoM5QbzjX3Nu15lKo=";

  test("a memory store and an encrypted store in one namespace return the original value", async (t) => {
    const ctx = new DefaultStatefulContext();
    const memory = new MemoryStore<string, User>({ persistentMap: new Map() });
    const encrypted = (await withEncryption<string, User>(encryptionKey)).wrap(
      new MemoryStore<string, User>({ persistentMap: new Map() }),
    );
    const cache = createCache({
      user: new Namespace<User>(ctx, {
        stores: [memory, encrypted],
        fresh: 60_000,
        stale: 300_000,
      }),
    });

    const user = { id: "userId", email: "user@email.com" };
    await cache.user.set("userId", user);
    const res = await cache.user.get("userId");
    t.expect(res.err).not.toBeDefined();
    t.expect(res.val).toEqual(user);
  });

  test("reading the same key twice returns the value both times", async (t) => {
    const memory: Store<"namespace", string> = new MemoryStore({ persistentMap: new Map() });
    const store = (await withEncryption<"namespace", string>(encryptionKey)).wrap(memory);

    await store.set("namespace", "key", {
      value: "value",
      freshUntil: Date.now() + 1000000,
      staleUntil: Date.now() + 100000000,
    });

    const first = await store.get("namespace", "key");
    t.expect(first.err).not.toBeDefined();
    t.expect(first.val?.value).toBe("value");

    const second = await store.get("namespace", "key");
    t.expect(second.err).not.toBeDefined();
    t.expect(second.val?.value).toBe("value");
  });

  test("set and get do not modify the given or stored entries", async (t) => {
    const map = new Map();
    const memory: Store<"namespace", string> = new MemoryStore({ persistentMap: map });
    const store = (await withEncryption<"namespace", string>(encryptionKey)).wrap(memory);

    const freshUntil = Date.now() + 1000000;
    const staleUntil = Date.now() + 100000000;
    const entry = { value: "value", freshUntil, staleUntil };
    await store.set("namespace", "key", entry);
    t.expect(entry).toEqual({ value: "value", freshUntil, staleUntil });

    t.expect(map.size).toBe(1);
    const [stored] = [...map.values()];
    const storedValue = stored.entry.value;
    t.expect(Object.keys(storedValue).sort()).toEqual(["ciphertext", "iv"]);
    t.expect(stored.entry.freshUntil).toBe(freshUntil);
    t.expect(stored.entry.staleUntil).toBe(staleUntil);

    const res = await store.get("namespace", "key");
    t.expect(res.err).not.toBeDefined();
    t.expect(res.val).toEqual({ value: "value", freshUntil, staleUntil });
    t.expect(res.val).not.toBe(stored.entry);
    t.expect(stored.entry.value).toBe(storedValue);
    t.expect(Object.keys(stored.entry.value).sort()).toEqual(["ciphertext", "iv"]);
  });
});

# CCS6314 Cryptography: Crypto step by step

An animated workbook for the CCS6314 calculations. Pick a topic and watch the numbers move between the boxes, one step at a time, with the written working below. For example, in the GCD table r2 slides into r1, then r slides into r2.

Download [index.html](index.html) and open it in any browser. There is nothing to install.

## What is inside

| Chapter | Topics |
| --- | --- |
| 1 | Number of keys |
| 2 | Modulo, GCD, extended Euclid, multiplicative inverse (table and reverse substitution), modular arithmetic |
| 3 | Shift, brute force, multiplicative, affine, autokey, Vigenère, Playfair, rotor, Vernam, Hill, rail fence, keyless, inverse key, keyed, columnar, Polybius |
| 4 | DES round key K1, DES round 1, S-box, P-box |
| 5 | SubBytes, AES round 1, MixColumns, AES-128 key expansion |
| 6 | ECB, CBC, CFB, OFB, CTR, ciphertext stealing |
| 7 | Sieve, divisibility test, prime counting, totient, Fermat and Euler, Miller-Rabin, CRT, square and multiply |
| 9 | Diffie-Hellman, inverse knapsack, knapsack, RSA, ElGamal |
| 10 to 13 | Hash attack effort, HMAC, RSA signature, DSA, Lamport one-time password |

Each example says if it comes from the lecture, a tutorial, or is "Not in slides" (made-up numbers, used where the slides only give formulas). A yellow note marks places where a slide has a typo.

## Controls

Play, Pause, Back, Next and a speed setting. The left and right arrow keys also work. Tick "Hide the steps ahead" to test yourself.

## Study guide

[study-guide.md](study-guide.md) has notes for Chapters 1 to 4, worked answers for Tutorials 1 to 4, the Chapter 1 MCQ answer key and a cheat sheet. Online version: https://claude.ai/artifact/FoeywNTt6NzFHQ3dywF7Kc

## Changing it

Edit the files in `src/`, then run `./build.sh` to rebuild `index.html`.

```
node tests/test.js     # runs every example
node tests/verify.js   # re-calculates the written equations
```

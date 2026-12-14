# Quiz 1 study guide: CCS6314 Chapters 1 to 4

Dec 14, 2026

## Tonight's study plan

About 4 hours gets you through all four chapters. Most marks come from the calculations in Ch 2 to Ch 4, so spend your time there and practise them by hand. Ch 1 is memorisation and the 40 MCQs below cover it well.

| Block | Time | What to do |
| --- | --- | --- |
| 1 | 40 min | Read Ch 1 below, then do the 40 Chapter 1 MCQs and check against the answer key |
| 2 | 45 min | Ch 2: do GCD and Extended Euclidean by hand until the table method is automatic |
| 3 | 75 min | Ch 3: encrypt one example of every cipher (shift, multiplicative, affine, autokey, Playfair, Vigenere, Hill, rail fence, columnar) |
| 4 | 50 min | Ch 4: Feistel equations, DES numbers, S-box lookup, 2DES and meet-in-the-middle |
| 5 | 30 min | Cover the answers and redo Tutorials 2 to 4, then read the cheat sheet before bed |

Bring a calculator. Most quiz arithmetic is mod 26 and small multiplicative inverses.

## Ch 1: Security goals and crypto basics

Ch 1 is pure definitions. Know which attack hits which goal, passive vs active, the 5 services, the 8 mechanisms, and the 5 cryptanalysis attack models in order.

**Security** means measures for Prevention, Detection and Recovery.

### CIA triad: goal, threat, attack class

| Goal | Means | Threatened by | Attack class |
| --- | --- | --- | --- |
| Confidentiality | Only the intended parties can read it | Snooping, traffic analysis (passive) | Interception |
| Integrity | Data received equals data sent | Modification, masquerading, replaying, repudiation (active) | Modification |
| Availability | Authorised users can always use the resource | Denial of Service | Interruption |

The fourth attack class is **Fabrication** (a fake that looks real). It is possible when there is no proper **authentication**. Watch the trap: the A in CIA is Availability, not Authentication.

### Passive vs active attacks

|  | Passive | Active |
| --- | --- | --- |
| What | Eavesdrop, nothing changed | Change messages or create fake ones |
| Examples | Release of message contents, traffic analysis | Masquerade, replay, modification, DoS |
| Detection | Hard to detect | Detectable with effort |
| Defence | Prevention (encryption) | Detection and recovery |

### X.800 (OSI security architecture)

- **Security attack**: an action that compromises security.
- **Security service**: a processing or communication service that enhances security, using one or more mechanisms.
- **Security mechanism**: a process that detects, prevents or recovers from an attack.
- **Threat** is a potential violation. **Attack** is a deliberate assault.

**5 services** (cheque analogy: Alice writes Bob a cheque):

1. Confidentiality: only Bob opens it (connection, connectionless, selective-field, traffic-flow).
2. Authentication: Bob knows it came from Alice. Peer entity (connection) vs data origin (connectionless, e.g. email).
3. Integrity: nobody can change the amount (with or without recovery, selective-field, connectionless).
4. Non-repudiation: Alice cannot deny writing it. Origin proof vs destination proof.
5. Access control: who may use which resource. Role management (user side) vs rule management (resource side).

**8 specific mechanisms**: Encipherment, Digital signature, Access control, Data integrity, Authentication exchange, Traffic padding (defeats traffic analysis), Routing control, Notarization (trusted third party).

### Two models

- **Network security model**: message over an insecure channel plus an opponent. Four tasks: design the algorithm, generate the secret key, distribute the key (often via a trusted third party), specify the protocol.
- **Network access security model**: information access threats and service threats. Defences are gatekeeper functions (passwords, screening) and internal controls (monitoring, intruder detection).

### Cryptography terms

- Cryptology = Cryptography (making) + Cryptanalysis (breaking).
- **Kerckhoffs' principle**: the algorithm can be public; security rests on the secret key.
- **Unconditional security**: unbreakable even with unlimited computing. Only the one-time pad.
- **Computational security**: cost to break exceeds the value, or time to break exceeds the useful lifetime.
- Keys: hash = 0, symmetric = 1 shared, asymmetric = 2 (public + private).
- Symmetric cannot give **non-repudiation**, because both sides hold the same key.
- To send Alice a secret: encrypt with **Alice's public key**. To sign: Alice uses **her private key**.

### Cryptanalysis attacks, weakest to strongest

| Attack | Attacker has |
| --- | --- |
| Ciphertext-only (COA) | Only ciphertext (most realistic) |
| Known-plaintext (KPA) | Some plaintext and ciphertext pairs |
| Chosen-plaintext (CPA) | Can encrypt plaintext of their choice |
| Chosen-ciphertext (CCA) | Can decrypt ciphertext of their choice |
| Chosen-text | CPA and CCA together |

Modern ciphers aim to be secure against CCA. Brute force tries every key, on average half the key space.

**Steganography** hides that a message exists at all. Its weakness: once the method is discovered it is worthless, so encrypt first and then hide.

## Ch 2: Math (GCD, Extended Euclid, mod arithmetic)

The one skill that matters: find a multiplicative inverse with the Extended Euclidean Algorithm. An inverse exists only when gcd(a, n) = 1.

### Divisibility and mod

- a | b means a divides b with no remainder. 3 | 123 is true (123 = 3 × 41). 5 | 26 is false.
- a mod n is the remainder r in a = qn + r with 0 ≤ r < n. It is never negative.
- Negative numbers: add n until you land in range. -7 mod 10 = 3. -78 mod 13 = 0. (C − 10) mod 26 = 2 − 10 = −8 → 18.
- **Reduce first**: (a + b) mod n = ((a mod n) + (b mod n)) mod n, and the same for − and ×. Example: (221 × 23) mod 22 = (1 × 1) mod 22 = 1.
- **Additive inverse** of a in Zn is n − a (they sum to 0). Every number has one.
- **Multiplicative inverse** of a: a × a⁻¹ ≡ 1 (mod n). Exists only if gcd(a, n) = 1.
- In mod 2, every number is its own additive and multiplicative inverse (1 + 1 = 0, 1 × 1 = 1). That is why XOR works for encryption and decryption.

### Euclidean algorithm (GCD)

Divide the bigger by the smaller, keep the remainder, shift, repeat. The last non-zero remainder is the GCD.

- gcd(2740, 1760): 2740 = 1760(1) + 980; 1760 = 980(1) + 780; 980 = 780(1) + 200; 780 = 200(3) + 180; 200 = 180(1) + 20; 180 = 20(9) + 0 → **20**
- gcd(161, 28): 161 = 28(5) + 21; 28 = 21(1) + 7; 21 = 7(3) + 0 → **7**
- gcd(20, 77) = 1, so 20 and 77 are coprime and 20 has an inverse mod 77.

### Extended Euclid: the table method

Start r1 = n, r2 = a, t1 = 0, t2 = 1. Each row: q = r1 div r2, r = r1 − q·r2, t = t1 − q·t2, then shift left. Stop when r2 = 0. If r1 = 1, the inverse is t1 mod n.

Example: inverse of 61 in Z90.

| q | r1 | r2 | r | t1 | t2 | t |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | 90 | 61 | 29 | 0 | 1 | −1 |
| 2 | 61 | 29 | 3 | 1 | −1 | 3 |
| 9 | 29 | 3 | 2 | −1 | 3 | −28 |
| 1 | 3 | 2 | 1 | 3 | −28 | 31 |
| 2 | 2 | 1 | 0 | −28 | 31 | −90 |
|  | 1 | 0 |  | 31 | −90 |  |

r1 = 1, so gcd = 1 and **61⁻¹ = 31 mod 90**. Check: 61 × 31 = 1891 = 21 × 90 + 1.

Back-substitution works too (slide 67): 97 = 7(13) + 6, 7 = 6(1) + 1. So 1 = 7 − 6 = 7 − (97 − 7·13) = 14(7) − 97, giving **7⁻¹ = 14 mod 97**.

If t comes out negative, add n. Example: 7⁻¹ mod 26 comes out as −11, which is **15**.

### Inverses in Z26 (memorise these, they appear in every Ch 3 question)

Z26\* has 12 elements with inverses: the odd numbers except 13.

| a | 1 | 3 | 5 | 7 | 9 | 11 | 15 | 17 | 19 | 21 | 23 | 25 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| a⁻¹ | 1 | 9 | 21 | 15 | 3 | 19 | 7 | 23 | 11 | 5 | 17 | 25 |

Letters: a=0, b=1, ..., z=25.

| a | b | c | d | e | f | g | h | i | j | k | l | m |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 11 | 12 |
| **n** | **o** | **p** | **q** | **r** | **s** | **t** | **u** | **v** | **w** | **x** | **y** | **z** |
| 13 | 14 | 15 | 16 | 17 | 18 | 19 | 20 | 21 | 22 | 23 | 24 | 25 |

Matrices are optional in Ch 2. You only need them for the Hill cipher: for a 2×2 key \[\[a, b\], \[c, d\]\], the inverse mod 26 is det⁻¹ × \[\[d, −b\], \[−c, a\]\], where det = ad − bc must be coprime with 26.

## Ch 3: Classical ciphers

Every classical cipher is either substitution (replace letters) or transposition (reorder letters). Substitution splits into monoalphabetic (same letter always maps to the same letter) and polyalphabetic (one letter can map to many).

### Monoalphabetic: shift, multiplicative, affine

| Cipher | Encrypt | Decrypt | Key space |
| --- | --- | --- | --- |
| Shift (additive) | C = P + k mod 26 | P = C − k mod 26 | 26 (Caesar is k = 3) |
| Multiplicative | C = P × k mod 26 | P = C × k⁻¹ mod 26 | 12 (k must have an inverse) |
| Affine (k1, k2) | C = P × k1 + k2 mod 26 | P = (C − k2) × k1⁻¹ mod 26 | 12 × 26 = 312 |

Affine decryption order matters: **subtract k2 first, then multiply by k1⁻¹**.

Worked examples from the slides:

- Shift k = 9, "this is dr tea" → CQRBRBMACNJ
- Multiplicative k = 7, "wednesday" → YCVNCWVAM. Decrypt "UAEGEAXP" with k = 9: multiply by 9⁻¹ = 3 → "i am smart"
- Affine (11, 16), "security" → GIMCVARU. Decrypt "GOJCBITONB" with (7, 25): (C − 25) × 15 → "brute force"

Weakness: tiny key spaces fall to brute force. Even a random alphabet (26! keys) falls to **frequency analysis**, because each letter keeps its frequency (E is most common in English; Al-Kindi, 9th century).

### Autokey

First subkey is the secret k; after that, each subkey is the previous plaintext letter. Example k = 13, "good morning": keys 13, g, o, o, d, m, o, r, n, i, n → **TUCRPAFEVVT**. Weak because you only need to try 25 starting keys.

### Playfair

1. Build a 5×5 square: keyword letters (no repeats), then the rest of the alphabet. I and J share a cell.
2. Split plaintext into pairs. A repeated letter in a pair gets an x between. Pad an odd end with x.
3. Same row: take the letter to the **right** (wrap). Same column: take the letter **below** (wrap).
4. Otherwise rectangle: each letter takes the letter in **its own row, the other letter's column**.
5. Decrypt: left, up, same rectangle.

Example, keyword "monarchy", "balloon" → ba lx lo on → **IB SU PM NA**.

```
M O N A R
C H Y B D
E F G I/J K
L P Q S T
U V W X Z
```

Weakness: bigram (pair) frequencies survive.

### Vigenere

Repeat the keyword under the plaintext and add letter by letter mod 26. It is m interleaved shift ciphers (m = key length). Example "it is raining now" with "cloud" → **KEWMUCTBCQIYCQ**.

Attack: find the key length with the **Kasiski test** (distances between repeated ciphertext chunks are multiples of m), then frequency-analyse each of the m columns.

### Hill (slides use C = K × P with column vectors)

Example "pay" = (15, 0, 24) with the 3×3 key on the slide → **LNS**. Decrypt with K⁻¹ mod 26, which exists only if det K is coprime with 26. Hides single-letter frequency.

### Vernam, one-time pad, rotor

- Vernam: C = P XOR K, P = C XOR K.
- **One-time pad**: truly random key, as long as the message, used once. The only cipher with perfect secrecy. Two problems: the key must be as long as the message, and generating and securely distributing that much random key is hard.
- Rotor: the mapping rotates after every letter, so repeated letters encrypt differently. Enigma was broken by Alan Turing.

### Transposition ciphers

Letters are only moved, so **letter frequencies are exactly those of English**. That is how you spot a transposition cipher.

- **Rail fence** (keyless): write in a zig-zag, read row by row. Depth 2, "meet you tonight" → MEYUOIH ETOTNGT.
- **Keyed block permutation**: ciphertext position i takes plaintext position key\[i\]. Key 5 1 2 4 3: "abcde" → "eabdc".
- **Inverse key**: write pairs (i, key\[i\]), flip them, sort by the first number. Key 5 1 2 4 3 → inverse 2 3 5 4 1.
- **Columnar** (keyless + keyed): write row by row into as many columns as the key length, reorder the columns by the key, read column by column. Decrypt: write column by column, apply the inverse, read row by row.
- **Double transposition**: do columnar twice with the same key. Much stronger.

### Product ciphers

One substitution or one transposition alone is weak. Combining substitution and transposition (a product cipher) is the idea behind DES in Ch 4.

## Ch 4: Feistel, DES and multiple DES

DES is a 16-round Feistel cipher: 64-bit block, 56-bit key, 48-bit round keys. Learn the numbers, the round equations, the S-box lookup, and why 2DES fails.

### Stream vs block

|  | Stream cipher | Block cipher |
| --- | --- | --- |
| Unit | 1 bit or byte at a time, XOR with a keystream | Fixed block (64 or 128 bits), padded |
| Examples | Vigenere, Vernam, RC4, SEAL, A5/1 | DES, 3DES, AES, Blowfish, RC5 |
| Plus | Fast, simple hardware | Strong diffusion |

### Shannon's two ideas

- **Diffusion**: hides the link between **plaintext and ciphertext**. Done by **permutation**.
- **Confusion**: hides the link between **key and ciphertext**. Done by **substitution** (S-boxes).

An ideal n-bit block cipher needs n × 2ⁿ key bits (for n = 64 that is 2⁷⁰), so it is impractical. Feistel approximates it.

### Feistel round (Horst Feistel, 1973)

```latex
L_i = R_{i-1} \qquad R_i = L_{i-1} \oplus F(R_{i-1}, K_i)
```

F never needs to be reversible, because decryption runs the same structure with the **subkeys in reverse order** (K16 down to K1). Design parameters: block size, key size, number of rounds, subkey generation, round function F.

### DES numbers to memorise

| Item | Value |
| --- | --- |
| Adopted | 1977 by NBS (now NIST), from IBM's LUCIFER (128-bit key) with NSA input |
| Block | 64 bits |
| Key | 64 bits given, 56 used (every 8th bit dropped as parity) |
| Rounds | 16, each with a 48-bit round key |
| Structure | IP, 16 rounds, 32-bit swap, IP⁻¹ |
| Controversy | Key cut from 128 to 56 bits; S-box design kept secret |

**Key schedule**: drop parity → PC-1 (56 bits) → split into C and D (28 each) → left circular shift (**1 bit in rounds 1, 2, 9, 16; 2 bits otherwise**, 28 in total) → PC-2 picks 48 bits = Ki.

**Round function F(R, K)**:

1. Expansion E: 32 → 48 bits.
2. XOR with the 48-bit round key.
3. 8 S-boxes, each **6 bits in, 4 bits out** (48 → 32). Row = bits 1 and 6 (outer). Column = bits 2 to 5 (middle).
4. Straight P-box permutation (32 → 32).
5. XOR the result with L to get the new R.

S-box example: 101110 into S1 → row 10 = 2, column 0111 = 7 → S1\[2\]\[7\] = 11 = **1011**.

**P-box types**: straight (n in, n out, a true permutation), compression (fewer out, some inputs dropped), expansion (more out, some inputs repeated). DES uses all three: E is expansion, PC-2 is compression, P is straight.

**Avalanche effect**: flipping 1 bit of plaintext or key changes about half the ciphertext bits.

### Multiple DES

| Variant | Encrypt | Real strength |
| --- | --- | --- |
| 2DES | C = E\_K2(E\_K1(P)) | About 2⁵⁷, not 2¹¹², because of meet-in-the-middle |
| 3DES, 2 keys | C = E\_K1(D\_K2(E\_K1(P))) | Strong |
| 3DES, 3 keys | C = E\_K3(D\_K2(E\_K1(P))) | Strong, used in PGP |

The middle step is a **decrypt** so that 3DES with all keys equal is the same as single DES (backward compatible).

**Meet-in-the-middle attack on 2DES** (a known-plaintext attack): with one known (P, C) pair, encrypt P under all 2⁵⁶ K1 values and store the results. Decrypt C under all 2⁵⁶ K2 values and look for a match in the middle value X = E\_K1(P) = D\_K2(C). Check any matches on a second pair. Cost is about 2 × 2⁵⁶ = 2⁵⁷, so 2DES is barely better than DES.

## Worked answers: Tutorials 1 to 4

Every calculation here was computed by script and cross-checked (the DES code passes the standard DES test vector). Try each question first, then check.

### Tutorial 1 (Ch 1)

- **Q1 CIA**: confidentiality (only the bank and you see your balance), integrity (a transfer amount cannot be altered), availability (the banking site stays up).
- **Q2**: passive attacks (eavesdropping, traffic analysis) are handled by **prevention**, mainly encryption. Active attacks (modify, masquerade, replay, DoS) are handled by **detection and recovery**.
- **Q3**: Denial of Service, e.g. flooding a server with bogus requests so real users cannot get in.
- **Q4**: authentication = proving the sender is who they claim; non-repudiation = the sender cannot later deny sending (or the receiver deny receiving).
- **Q7 (RM500 became RM5000)**: **modification of message**, an active attack on **integrity**. Prevent it with an integrity mechanism such as a MAC, hash or digital signature, so the bank detects any change.
- **Q9 (11 players, symmetric)**: everyone to everyone needs n(n − 1)/2 = 11 × 10 / 2 = **55 keys**. Through a trusted coach, each player shares one key with the coach: **11 keys**.
- **Q10 (asymmetric)**: each player needs one key pair: **11 pairs (22 keys)**. With the coach relaying, the coach also needs a pair: 12 pairs.

### Tutorial 2 (Ch 2)

- **Q1a**: 5 | 26 false; 3 | 123 true; 27 ∤ 127 true; 15 ∤ 21 true.
- **Q1b**: −78 mod 13 = **0**; 0 mod 13 = **0**; 150 mod 15 = **0**; −66 mod 33 = **0**.
- **Q2a**: 220 = 88(2) + 44; 88 = 44(2) + 0 → gcd(88, 220) = **44**.
- **Q2b**: 7 = 4(1) + 3; 4 = 3(1) + 1; 3 = 1(3) + 0. gcd(4, 7) = **1**, with 4(2) + 7(−1) = 1, so **s = 2, t = −1**.
- **Q3**: (4223 + 17323) mod 10 = (3 + 3) = **6**; (2468 − 43) mod 15 = (8 − 13) = −5 → **10**; (144 × 34) mod 12 = (0 × 10) = **0**; (221 × 23) mod 22 = (1 × 1) = **1**.
- **Q4**: 61 in Z90: gcd = 1, inverse **31** (table in Ch 2 above). 132 in Z180: gcd = **12**, so **no inverse**.
- **Q5**: A + N = 0 + 13 = **N**; A + 6 = **G**; Y − 5 = 24 − 5 = 19 = **T**; C − 10 = −8 → 18 = **S**.

### Tutorial 3 (Ch 3)

- **Q2 (max ciphertext letters changed by one plaintext change)**: affine 1; autokey **2** (the letter itself, and the next one because it is the next subkey); one-time pad 1; rotor 1.
- **Q3 (one-time pad problems)**: the key must be as long as the message and never reused, and creating and securely sharing that much truly random key is impractical.
- **Q4 "exe" (e = 4, x = 23)**:
  - Additive k = 20: 24, 17, 24 → **YRY**. Decrypt by subtracting 20.
  - Multiplicative k = 15: 60 mod 26 = 8, 345 mod 26 = 7 → **IHI**. Decrypt by multiplying by 15⁻¹ = 7.
  - Affine (15, 20): 8 + 20 = 2, 7 + 20 = 1 → **CBC**. Decrypt: (2 − 20) × 7 = −126 mod 26 = 4 = e.
- **Q5 Playfair, key GUIDANCE**: pairs th ek ey is hi dx de nu nd er th ed ox or pa dx → **PO CL BX DR LG IY IB CG BG LX PO BI LZ LT TG IY**.

```
G U I D A
N C E B F
H K L M O
P Q R S T
V W X Y Z
```

- **Q6 Hill, key \[\[9, 4\], \[5, 7\]\], "meet me"** (C = K × P, as on the slides): me → (20, 10), et → (8, 23), me → (20, 10) → **UKIXUK**. det = 63 − 20 = 43 = 17 mod 26, 17⁻¹ = 23, so K⁻¹ = \[\[5, 12\], \[15, 25\]\]. Check: 5(20) + 12(10) = 220 mod 26 = 12 = m.
- **Q7 "the house is being sold tonight"**:
  - Vigenere, key "dollars": **WVPSOLKHWDMEZFJGZWDKGQWRST**
  - Autokey k = 7: **AALLVIMWMATFMVTYGZOWHBVONA**
- **Q8 rail fence**: depth 2 gives **FULLY FILLED POT DOES NOT SPILL**. Depths 3 and 4 give nonsense, so the depth is 2.
- **Q9 columnar, key 5 1 6 2 4 3 7**: decryption key = **2 4 6 5 1 3 7**. The 56 letters make 8 rows × 7 columns. Undoing the columnar step **twice** (it is two-stage) gives **A SHIP IN HARBOUR IS SAFE BUT THAT IS NOT WHAT SHIPS ARE BUILT FOR** (padded with xyzz).
- **Q10 Polybius, "multimedia"**: **43 52 53 42 44 43 15 25 44 55**.

### Tutorial 4 (Ch 4)

- **Q1**: block vs stream and diffusion vs confusion, see Ch 4 above.
- **Q2**: the **meet-in-the-middle attack** makes 2DES only about 2⁵⁷ work instead of 2¹¹².
- **Q3 P-boxes**: (i) 4 2 2 5 1 4 3 is **expansion** (5 inputs, 7 outputs, 2 and 4 repeated). (ii) 5 7 9 1 2 8 4 is **compression** (9 inputs, 7 outputs, 3 and 6 dropped). (iii) 4 2 6 7 1 5 3 is **straight** (7 in, 7 out, each used once).
- **Q4 S-box** (row 0 = 0 2 1 3, row 1 = 2 0 3 1): 010 → row 0, col 2 → 1 = **01**; 001 → row 0, col 1 → 2 = **10**; 111 → row 1, col 3 → 1 = **01**.
- **Q5 DES round 1**, key = plaintext = FEDCBA9876543210:

| Step | Result (hex) | Result (binary) |
| --- | --- | --- |
| PC-1, C0 |  | 0000111 1001100 1101010 1011111 |
| PC-1, D0 |  | 0101010 1001100 1100001 1111111 |
| Shift 1 left: C1 |  | 0001111 0011001 1010101 0111110 |
| Shift 1 left: D1 |  | 1010101 0011001 1000011 1111110 |
| (i) K1 = PC-2(C1D1) | F4FD9864B65A | 111101 001111 110110 011000 011001 001011 011001 011010 |
| (ii) L0 | 33FF3300 | 0011 0011 1111 1111 0011 0011 0000 0000 |
| (ii) R0 | 0F550F55 | 0000 1111 0101 0101 0000 1111 0101 0101 |
| (iii) E\[R0\] | 85EAAA85EAAA | 100001 011110 101010 101010 100001 011110 101010 101010 |
| (iv) A = E\[R0\] XOR K1 | 711732E15CF0 | 011100 010001 011100 110010 111000 010101 110011 110000 |
| (vi) B (S-box output) | 0C216D50 | 0000 1100 0010 0001 0110 1101 0101 0000 |
| (vii) P(B) | 921C209C | 1001 0010 0001 1100 0010 0000 1001 1100 |
| (viii) R1 = P(B) XOR L0 | A1E3139C | 1010 0001 1110 0011 0001 0011 1001 1100 |
| (ix) After round 1, L1 R1 | 0F550F55 A1E3139C | L1 = R0 |

(v) S-box lookups (row = outer bits, column = middle 4 bits):

| S-box | Input | Row | Col | Output |
| --- | --- | --- | --- | --- |
| S1 | 011100 | 0 | 14 | 0 = 0000 |
| S2 | 010001 | 1 | 8 | 12 = 1100 |
| S3 | 011100 | 0 | 14 | 2 = 0010 |
| S4 | 110010 | 2 | 9 | 1 = 0001 |
| S5 | 111000 | 2 | 12 | 6 = 0110 |
| S6 | 010101 | 1 | 10 | 13 = 1101 |
| S7 | 110011 | 3 | 9 | 5 = 0101 |
| S8 | 110000 | 2 | 8 | 0 = 0000 |

## Chapter 1 MCQ answer key

Answers to the 40 questions in Chapter1\_MCQs\_Questions-1.pdf. The file has no official key, so these are worked out from the Ch 1 slides.

| Q | Ans | Q | Ans | Q | Ans | Q | Ans |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | D | 11 | B | 21 | B | 31 | B |
| 2 | B | 12 | B | 22 | B | 32 | B |
| 3 | C | 13 | C | 23 | B | 33 | B |
| 4 | B | 14 | C | 24 | B | 34 | C |
| 5 | C | 15 | C | 25 | B | 35 | B |
| 6 | B | 16 | B | 26 | B | 36 | B |
| 7 | B | 17 | B | 27 | B | 37 | B |
| 8 | C | 18 | C | 28 | B | 38 | B |
| 9 | C | 19 | C | 29 | C | 39 | C |
| 10 | B | 20 | B | 30 | B | 40 | A |

Tricky ones: Q1 (Authentication is not in CIA), Q14 (active attacks are hard to prevent but detectable), Q18 (assurance of who sent it is authentication, not non-repudiation), Q39 (the others are pervasive mechanisms).

## Last-minute cheat sheet

Read this right before the quiz.

- Interruption → availability. Interception → confidentiality. Modification → integrity. Fabrication → no authentication.
- Passive = hard to detect, so prevent (encrypt). Active = hard to prevent, so detect and recover.
- 5 services: confidentiality, authentication, integrity, non-repudiation, access control.
- Attack models, weakest to strongest: COA, KPA, CPA, CCA, chosen-text.
- Only the one-time pad is unconditionally secure. Symmetric crypto cannot give non-repudiation.
- Encrypt to Alice with Alice's public key. Alice signs with Alice's private key.
- Inverse exists only if gcd = 1. Negative mod: keep adding n.
- Z26 inverse pairs: 1-1, 3-9, 5-21, 7-15, 11-19, 17-23, 25-25.
- Affine decrypt: subtract k2 first, then multiply by k1⁻¹. Key space 312.
- Playfair: same row right, same column down, else swap columns. I/J share. Split doubles with x.
- Vigenere broken by Kasiski (key length) then frequency analysis per column.
- Transposition keeps English letter frequencies. Inverse key: flip (i, key\[i\]) pairs and sort.
- Diffusion = permutation (plaintext ↔ ciphertext). Confusion = substitution (key ↔ ciphertext).
- Feistel: Lᵢ = Rᵢ₋₁, Rᵢ = Lᵢ₋₁ XOR F(Rᵢ₋₁, Kᵢ). Decrypt with keys reversed.
- DES: 64-bit block, 56-bit key, 16 rounds, 48-bit subkeys, 8 S-boxes 6 → 4, E-box 32 → 48, shift 1 in rounds 1, 2, 9, 16.
- S-box: row = first and last bit, column = middle 4 bits.
- 2DES ≈ 2⁵⁷ because of meet-in-the-middle (a known-plaintext attack). 3DES uses E-D-E for backward compatibility.

// Hashes
import { sha256 } from "sila-cryptography/sha256";
import { keccak256 } from "sila-cryptography/keccak";
import { ripemd160 } from "sila-cryptography/ripemd160";
import { blake2b } from "sila-cryptography/blake2b";

// KDFs
import { pbkdf2Sync } from "sila-cryptography/pbkdf2";
import { scryptSync } from "sila-cryptography/scrypt";

// Random
import { getRandomBytesSync } from "sila-cryptography/random";

// AES encryption
import { encrypt } from "sila-cryptography/aes";

// secp256k1 elliptic curve operations
import { secp256k1 } from "sila-cryptography/secp256k1";

// BIP32 HD Keygen, BIP39 Mnemonic Phrases
import { HDKey } from "sila-cryptography/hdkey";
import { generateMnemonic as gm1 } from "sila-cryptography/bip39";
import { generateMnemonic as gm2 } from "sila-cryptography/bip39/index";
import { wordlist } from "sila-cryptography/bip39/wordlists/english";

// utilities
import { hexToBytes, toHex, utf8ToBytes } from "sila-cryptography/utils";

import * as w1 from 'sila-cryptography/bip39/wordlists/czech';
import * as w2 from 'sila-cryptography/bip39/wordlists/english';
import * as w3 from 'sila-cryptography/bip39/wordlists/french';
import * as w4 from 'sila-cryptography/bip39/wordlists/italian';
import * as w5 from 'sila-cryptography/bip39/wordlists/japanese';
import * as w6 from 'sila-cryptography/bip39/wordlists/korean';
import * as w7 from 'sila-cryptography/bip39/wordlists/simplified-chinese';
import * as w8 from 'sila-cryptography/bip39/wordlists/spanish';
import * as w9 from 'sila-cryptography/bip39/wordlists/traditional-chinese';

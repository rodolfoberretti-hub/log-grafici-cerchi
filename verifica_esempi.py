#!/usr/bin/env python3
"""Verifica indipendente dei file di log di esempio, con la sola libreria standard di Python.
Non usa il codice della pagina: rilegge il formato RCAPLOG2 descritto nel README e ricalcola le impronte.
Rodolfo Berretti, ORCID 0009-0008-3313-1951 · licenza MIT (codice)
Uso: python3 verifica_esempi.py   (oppure indicando i file da controllare)"""
import gzip, hashlib, struct, sys, pathlib

NT = 144

def verifica(percorso):
    grezzo = pathlib.Path(percorso).read_bytes()
    b = gzip.decompress(grezzo) if grezzo[:2] == b'\x1f\x8b' else grezzo
    assert b[:8] == b'RCAPLOG2', 'intestazione diversa da RCAPLOG2'
    fine = len(b) - 32
    assert hashlib.sha256(b[:fine]).digest() == b[fine:], "impronta dell'intero file non corrispondente"
    n = b[8] << 8 | b[9]
    pos, lunghezze, ore = 10, [], []
    for k in range(n):
        L = b[pos] << 8 | b[pos + 1]; pos += 2
        codice = b[pos:pos + L]; pos += L
        nv = b[pos] << 8 | b[pos + 1]; pos += 2
        assert nv == NT * 8, f'fotogramma {k+1}: {nv} byte di valori invece di {NT*8}'
        valori = b[pos:pos + nv]; pos += nv
        impronta = b[pos:pos + 32]; pos += 32
        assert hashlib.sha256(codice + valori).digest() == impronta, f'fotogramma {k+1}: impronta non corrispondente'
        ore.append(codice[0] << 8 | codice[1])
        assert len(struct.unpack('>144d', valori)) == NT
        lunghezze.append(L)
    assert pos == fine, f'{fine - pos} byte in più o in meno alla fine'
    assert ore == sorted(set(ore)), 'ore dei fotogrammi non in ordine'
    return f'{pathlib.Path(percorso).name}: {len(grezzo)} byte, {n} fotogrammi da T+{ore[0]} a T+{ore[-1]} h, codici {min(lunghezze)}–{max(lunghezze)} byte, tutte le impronte verificate'

if __name__ == '__main__':
    cartella = pathlib.Path(__file__).resolve().parent
    files = sys.argv[1:] or sorted(str(p) for p in cartella.glob('marte-log-scenario-*.rcap.gz'))
    errori = 0
    for f in files:
        try:
            print('SUPERATA ', verifica(f))
        except Exception as e:
            errori += 1
            print('FALLITA  ', f, '·', e)
    sys.exit(1 if errori else 0)

# Ambrazas Bitcoin Index (ABI) · v0.1

[Atidaryti indeksą lietuviškai](https://ambrazas.lt/bitcoin/) · [Open the English dashboard](https://ambrazas.lt/en/bitcoin/)

A lightweight BTC/USD closing-price range indicator by [Tomas Ambrazas](https://ambrazas.lt/). The live dashboard is available in Lithuanian and English. This repository includes the Lithuanian app and Chrome Manifest V3 popup. No account, portfolio data or API keys required.

[Atsisiųsti „Chrome“ plėtinį (ZIP)](https://github.com/Tomas-Ambrazas/ambrazas-bitcoin-index/raw/refs/heads/main/ABI-Chrome.zip)

## WordPress ir HTML

[Atsisiųsti įskiepį „WordPress“ (ZIP)](https://github.com/Tomas-Ambrazas/ambrazas-bitcoin-index/raw/refs/heads/main/ABI-WordPress.zip)

Įdiegę pridėkite trumpojo kodo bloką `[ambrazas_bitcoin_index]` arba `[ambrazas_bitcoin_index lang="en"]`. Kitose svetainėse įterpkite:

```html
<iframe title="Ambrazas Bitcoin Index" src="https://ambrazas.lt/bitcoin/widget.html" width="100%" height="230" loading="lazy" referrerpolicy="no-referrer" style="border:0"></iframe>
```

For English use `https://ambrazas.lt/en/bitcoin/widget.html`. The frame connects to ambrazas.lt and Coinbase Exchange. See [external services](wordpress/ambrazas-bitcoin-index/readme.txt) and [extension privacy](store/PRIVACY.md).

## Ką rodo skaičius?

ABI parodo paskutinės užbaigtos UTC dienos bitkoino uždarymo kainos vietą dviejuose istoriniuose intervaluose. Jis nematuoja nuotaikų, neprognozuoja grąžos ir nėra Tomo rekomendacija.

Kiekvieno laikotarpio balas yra 100 × (paskutinė kaina − minimumas) / (maksimumas − minimumas). Skaičiuojamos 90 ir 200 dienų uždarymo kainos, įskaitant vertinamą dieną. Jei intervalas nekinta, jo balas 50. Abiejų balų vidurkis apvalinamas iki vienetų. Kai vienas balas yra 30, kitas 60, ABI yra 45. Dienos ribos nustatomos pagal įrenginio laikrodį.

- 0–24 apatinė intervalo dalis
- 25–74 vidurinė dalis
- 75–100 viršutinė dalis

30 taškų grafikui reikia 229 užbaigtų dienų iš [Coinbase Exchange](https://docs.cdp.coinbase.com/api-reference/exchange-api/rest-api/products/get-product-candles). Jei duomenų trūksta, kortelė nerodoma. Rezultatas atnaujinamas atidarius programą, paspaudus atnaujinimo mygtuką arba pasikeitus UTC dienai matomame lange. Pokytis nuo 200 dienų maksimumo rodomas atskirai ir ABI balo nekeičia. Skirtingų biržų rezultatai gali skirtis.

## Bandymas

1. Chrome sistemoje išskleiskite ABI-Chrome.zip į atskirą aplanką. Adresu chrome://extensions įjunkite kūrėjo režimą ir spauskite „Load unpacked“. Pasirinkite aplanką su manifest.json.
2. Telefonams skelbkite app/ turinį atskirame HTTPS kataloge. Naršyklės meniu pasirinkite įdiegimą arba įtraukimą į pradžios ekraną. Puslapio failai gali būti saugomi įrenginyje. Duomenims būtinas internetas.
3. Vietinis bandymas kompiuteryje – python3 -m http.server 8000 --directory app ir http://localhost:8000/.
4. Formulės testai – node test.js. Plėtinio paketo kūrimas – python3 build.py (Pillow ir DejaVu Serif).

## Privatumas

Programėlė neseka naršymo istorijos, nenaudoja reklamos ar analitikos. Naršyklė užklausia api.exchange.coinbase.com, todėl šis paslaugos teikėjas gauna įprastus ryšio duomenis, įskaitant IP adresą. Plėtiniui reikia prieigos tik prie šio API domeno. Tekstas į iškarpinę įrašomas tik naudotojo prašymu.

## Citavimas

Tomas Ambrazas, Ambrazas Bitcoin Index v0.1, vertinamos dienos data (UTC), [ambrazas.lt](https://ambrazas.lt/). Duomenų šaltinis – Coinbase Exchange. Prieš viešą platinimą patikrinkite paslaugos duomenų naudojimo sąlygas.

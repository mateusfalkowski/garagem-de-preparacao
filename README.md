# Garagem de preparação

Jogo de arrancada e preparação de carros. Roda no navegador, sem instalar nada além de um servidor de arquivos.

## Rodar

```bash
python -m http.server 8000
```

Abra http://localhost:8000. Abrir o `index.html` direto não funciona, porque o navegador bloqueia os modelos 3D.

## Onde fica cada coisa

| Arquivo | O que tem |
|---|---|
| `index.html`, `estilo.css` | Telas e visual |
| `jogo.js` | Física, carreira, loja, injeção, logs, corrida e som |
| `data.js` | Catálogo de peças (`window.PECAS`) |
| `world.js` | Cena 3D: estúdio, pista, público, cabine |
| `oficina/` | Desmontagem do Gol: partes móveis, motor, câmera, regras |
| `cars/` | Modelos `.glb` |
| `lib/` | Three.js r147 e GLTFLoader |

## Por onde começar

- **Nova peça:** acrescente no **fim** do `data.js`, com o próximo número em `i`. A carreira salva guarda esse número, então não mude os antigos.
- **Carros:** lista `C`, no começo do `jogo.js` (motor, torque, marchas, peso, preço).
- **Física da corrida:** função `step`. Potência em `air`, `ev` e `torque`.
- **Quebras:** `q.dm` acumula o desgaste em `step`, e os textos ficam em `DEU`.
- **O que cada peça exige:** função `falta`.
- **Rivais e capítulos:** lista `CAP`.
- **Cabine:** bloco "cabine" no `world.js`. `CAB` guarda a posição do olho em cada carro.
- **Modelo 3D novo:** objeto `MOD` no `world.js`. O carro precisa de rodas separadas e pintura com material próprio.

No console, `G` dá acesso ao estado: `G.car()`, `G.cfg()`, `G.nav("garage")`.

## Peças marcadas com `es`

Preço ou desempenho estimado, não pesquisado. `es: "tudo"` é peça genérica.

## Créditos dos modelos

- [Gol GTi, por Ezo](https://sketchfab.com/3d-models/1999-volkswagen-gol-2000-gti-g2-be772162e96746d0a4470e52dc7fbb1d), CC BY-NC
- [Opala, por coptrum](https://sketchfab.com/3d-models/80s90s-chevrolet-opala-9a54b1a9aa9a4b7b92a2b35dda15297c), CC BY
- [Skyline, por Pooya_dh](https://sketchfab.com/3d-models/nissan-gtr-r34-skyline-gt-r-skyline-5eed440cfd094c5a8fdc9929eb43ab02), CC BY

Cores, recortes e arquivos foram adaptados. O modelo do Gol não permite uso comercial, então o jogo não pode ser vendido com ele. Projeto pessoal, sem ligação com as marcas citadas.

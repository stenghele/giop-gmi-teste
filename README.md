# SIGOP — plataforma unificada de operações e patrulhamento (teste)

Solução unificada que parte do **GMI-POS completo** (app da viatura + Central de
Operações, com login, ordens de serviço, escala, guardas e estatísticas) e
acrescenta a **lógica de análise do GIOP** (cobertura por via/bairro, corredores
com contagem de passagens e paradas recorrentes).

> ⚠️ **Repositório de teste.** Nunca commitar dados reais (placas, rotas,
> nomes, escala, ocorrências). O `.gitignore` já barra os formatos mais comuns.

## Funcionalidades (do GMI-POS, preservadas)

- `index.html` — app da viatura: início de turno, GPS/trilha, POs, missões, status J, boletim, cobertura, relatório.
- `central.html` — Central de Operações: ao vivo, guarnições, planejamento, ordens de serviço, documentos, cadastros, estatísticas, furtos.
- `escala.html` — Minha escala (24x72 + 12/12/12/60).
- `instrucao.html` — Instruções/avaliações.

## O que o GIOP acrescenta

- `cobertura.html` — nova página de **Cobertura** (ligada no topo da Central): cobertura por bairro, corredores comerciais com passagens e paradas recorrentes (≥10 min).
- Nesta v1 de teste, a Cobertura roda com **dados fictícios de amostra** (`dados-cobertura-exemplo.js`). Na solução final, lê as trilhas reais (Geocar/Firestore) e a malha do GeoItajaí — ver a proposta ao SETEC.

## Como testar

Não há build. Abra o `index.html` num navegador, ou publique as páginas (GitHub Pages).

**Para testar login, Central, escala e guardas**, é preciso um Firebase. Use um
**projeto de teste separado** — nunca o de produção `gmi-pos` (as viaturas usam
ao vivo). Edite `config.js` com as credenciais do projeto de teste. Enquanto a
config for `COLE_AQUI`, o app abre a interface mas o backend fica inerte.

A página **Cobertura** funciona sem Firebase (dados de amostra).

## Origem

- Base: `GMI-POS` (Diretoria Operacional da GMI).
- Camada de análise: protótipo GIOP (SMSP).
- Concepção, cruzamento e proposta de institucionalização: documentos que acompanham esta solução.

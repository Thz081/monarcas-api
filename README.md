# Monarcas API

Serviço de imagens do [MonarcasBot](https://github.com/Thz081/MonarcasBot). As duas rotas retornam PNGs de 600 × 400 pixels.

## Execução local

Use Node.js 22. Instale com `npm ci`, rode `npm test` e inicie com `npm start`. Por padrão o servidor atende em `127.0.0.1:3000`. Para trocar a porta no Linux, use `PORT=3100 npm start`.

Em outro terminal, experimente os seguintes pedidos com personagens fictícios.

```bash
curl -f 'http://127.0.0.1:3000/api/teste?nome=Lua&classe=mago&hp=60&maxhp=100' -o perfil.png
curl -f 'http://127.0.0.1:3000/api/batalha?classe=guerreiro&monstro=goblin&local=dungeon' -o batalha.png
```

O perfil aceita nível, experiência e mana pelos parâmetros `nivel`, `xp`, `maxxp`, `mp` e `maxmp`. A batalha aceita `hp`, `maxhp`, `hpmonstro` e `maxhpmonstro`. Os testes usam a fonte e as imagens em `api/` e dispensam a sessão do bot.

## Vercel

A Vercel encaminha as rotas de `/api/` para `api/index.js` conforme `vercel.json`. A importação exporta o aplicativo Express sem abrir uma porta. Ao atualizar os personagens, inclua os recursos em `api/assets/` e confira o teste de renderização antes do envio.

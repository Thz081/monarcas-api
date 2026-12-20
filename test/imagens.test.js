const assert = require('node:assert/strict');
const { once } = require('node:events');
const test = require('node:test');
const { loadImage } = require('canvas');
const app = require('../api');

test('renderiza os cartões em PNG usando os recursos locais', async t => {
    const server = app.listen(0, '127.0.0.1');
    t.after(() => new Promise(resolve => server.close(resolve)));
    await once(server, 'listening');
    for (const rota of ['teste', 'teste?nome=Lua&classe=mago', 'batalha?classe=guerreiro&monstro=goblin&local=dungeon']) {
        await t.test(rota, async () => {
            const resposta = await fetch(`http://127.0.0.1:${server.address().port}/api/${rota}`);
            assert.equal(resposta.status, 200);
            assert.match(resposta.headers.get('content-type'), /^image\/png/);
            const imagem = await loadImage(Buffer.from(await resposta.arrayBuffer()));
            assert.equal(imagem.width, 600);
            assert.equal(imagem.height, 400);
        });
    }
});

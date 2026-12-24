const CACHE_NAME = "invista-app-v1";

const ARQUIVOS_CACHE = [
  "./",
  "./index.html",
  "./manifest.json",
  "./icons/icon-192.png",
  "./icons/icon-512.png"
];

// =====================================================
// INSTALAÇÃO
// =====================================================

self.addEventListener("install", function (evento) {

  evento.waitUntil(

    caches.open(CACHE_NAME)
      .then(function (cache) {

        return cache.addAll(ARQUIVOS_CACHE);

      })
      .then(function () {

        return self.skipWaiting();

      })

  );

});

// =====================================================
// ATIVAÇÃO
// =====================================================

self.addEventListener("activate", function (evento) {

  evento.waitUntil(

    caches.keys()
      .then(function (nomes) {

        return Promise.all(

          nomes
            .filter(function (nome) {

              return nome !== CACHE_NAME;

            })
            .map(function (nome) {

              return caches.delete(nome);

            })

        );

      })
      .then(function () {

        return self.clients.claim();

      })

  );

});

// =====================================================
// REQUISIÇÕES
// =====================================================

self.addEventListener("fetch", function (evento) {

  const url = new URL(evento.request.url);

  // Não armazenar dados externos ou financeiros.

  if (url.origin !== self.location.origin) {
    return;
  }

  evento.respondWith(

    caches.match(evento.request)
      .then(function (resposta) {

        if (resposta) {
          return resposta;
        }

        return fetch(evento.request);

      })

  );

});

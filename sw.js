self.addEventListener("install", e => {
e.waitUntil(
caches.open("nesbat-game").then(cache => {
return cache.addAll(["index.html"]);
})
);
});

// var admin = require("firebase-admin");

// var serviceAccount = require("../serviceAccountKey.json");

// const app = admin.initializeApp({
//   credential: admin.credential.cert(serviceAccount)
// });

// module.exports = app

const { initializeApp, cert } = require("firebase-admin/app");

const serviceAccount = require("../serviceAccountKey.json");

const app = initializeApp({
    credential: cert(serviceAccount)
});

module.exports = app;
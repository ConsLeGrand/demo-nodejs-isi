const express = require("express");

const app = express();
const port = 3000;

app.get("/", (req, res) => {
  res.send(`
<!DOCTYPE html>
<html lang="fr">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>Node.js Docker Demo</title>

<style>
*{
  margin:0;
  padding:0;
  box-sizing:border-box;
}

body{
  font-family: Inter, Arial, sans-serif;
  min-height:100vh;
  display:flex;
  justify-content:center;
  align-items:center;
  background:linear-gradient(135deg,#0f172a,#1e293b,#334155);
  color:white;
}

.card{
  width:420px;
  padding:2rem;
  border-radius:24px;
  background:rgba(255,255,255,0.08);
  backdrop-filter:blur(12px);
  border:1px solid rgba(255,255,255,0.15);
  box-shadow:0 20px 50px rgba(0,0,0,.4);
}

.badge{
  display:inline-block;
  padding:6px 12px;
  border-radius:999px;
  background:#22c55e;
  color:#052e16;
  font-weight:600;
  margin-bottom:1rem;
}

h1{
  margin-bottom:1rem;
}

p{
  color:#cbd5e1;
  line-height:1.6;
}

.info{
  margin-top:1.5rem;
  padding:1rem;
  border-radius:12px;
  background:rgba(255,255,255,0.05);
}

button{
  margin-top:1.5rem;
  width:100%;
  border:none;
  border-radius:12px;
  padding:12px;
  font-size:16px;
  font-weight:bold;
  cursor:pointer;
  background:#3b82f6;
  color:white;
}

button:hover{
  background:#2563eb;
}
</style>
</head>

<body>

<div class="card">
  <div class="badge">🐳 Docker OK</div>

  <h1>Node.js Container Demo</h1>

  <p>
    Cette application tourne dans un conteneur Docker.
    Elle permet de vérifier rapidement le déploiement,
    le mapping des ports et l'accès HTTP.
  </p>

  <div class="info">
    <strong>Heure serveur :</strong>
    <div>${new Date().toLocaleString()}</div>
  </div>

  <button onclick="location.reload()">
    Rafraîchir
  </button>
</div>

</body>
</html>
  `);
});

app.listen(port, () => {
  console.log("Application démarrée sur le port 3000");
});
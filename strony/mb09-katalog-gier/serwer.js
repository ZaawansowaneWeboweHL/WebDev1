import express from 'express';
import path from 'node:path';

const app = express();
const PORT = 3000;

app.use("/bootstrap", express.static(path.join(import.meta.dirname, "node_modules/bootstrap/dist")));
app.use(express.static(path.join(import.meta.dirname, "public")));

app.listen(PORT, (blad) => {
    if (blad){
        console.error("Nie można uruchomić serwera: ", blad.message);
        return;
    }
    console.log(`Serwer działa: http://localhost:${PORT}`);
});
import Express from "express";
import https from "https"; // Importa módulo nativo para HTTPS

const server = Express();

// Rota que faz a requisição HTTP para stackx.com.br
server.get("/", (req, res) => {
    https.get("https://www.stackx.com.br", (resp) => {       
        let data = "";

        // Recebe os dados em partes
        resp.on("data", (chunk) => {
            data += chunk;
        });

        // Quando termina de receber tudo
        resp.on("end", () => {
            res.send(data); // Retorna o conteúdo da página
        });

    }).on("error", (err) => {
        console.error("Erro na requisição:", err.message);
        res.status(500).send("Erro ao acessar o site externo");
    });
});

server.listen(1234, () => {
    console.log("Servidor escutando na porta 1234");
});



import express from "express"
import fetch from "node-fetch"
import dotenv from "dotenv"
import cors from "cors"
import path from "path"
import { fileURLToPath } from "url"

dotenv.config()

const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)

const app = express()

app.use(cors())
app.use(express.json())
app.use(express.static("public"))
app.use(express.static(path.join(__dirname, "public")))

app.post("/gerar", async (req, res) => {

    const textoUsuario = req.body.texto

    if (!textoUsuario) {
        return res.status(400).json({ erro: "Texto não enviado" })
    }

    try {

        const resposta = await fetch("https://api.groq.com/openai/v1/chat/completions", {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                "Authorization": `Bearer ${process.env.GROQ_API_KEY}`
            },
            body: JSON.stringify({
                model: "llama-3.3-70b-versatile",
                messages: [
                    {
                        role: "system",
                        content: "Você é um gerador de código HTML e CSS. Responda SOMENTE com código puro. NUNCA use crases, markdown ou explicações. Formato: primeiro <style> com o CSS, depois o HTML. Siga EXATAMENTE o que o usuário pedir. Se pedir algo quicando, use translateY no @keyframes. Se pedir algo girando, use rotate."
                    },
                    {
                        role: "user",
                        content: textoUsuario
                    }
                ]
            })
        })

        if (!resposta.ok) {
            return res.status(500).json({ erro: "Erro na API da Groq" })
        }

        const dados = await resposta.json()
        res.json(dados)

    } catch (erro) {
        res.status(500).json({ erro: "Erro interno no servidor" })
    }

})

app.listen(3000, () => {
    console.log("Servidor rodando em http://localhost:3000")
})
require('dotenv').config();
const express = require('express');
const cors = require('cors');
const { GoogleGenerativeAI } = require('@google/generative-ai');

const app = express();
const port = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());

// Initialize Gemini
const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

app.post('/api/check-usage', async (req, res) => {
  const { sentence } = req.body;

  if (!sentence) {
    return res.status(400).json({ error: 'Frase é obrigatória' });
  }

  try {
    const model = genAI.getGenerativeModel({ model: "gemini-pro" });

    const prompt = `
      Você é um professor de português rigoroso e especialista em semântica.
      Analise a seguinte frase: "${sentence}".
      O usuário quer saber se o uso da palavra "literalmente" está correto.
      
      Regras de validação:
      1. Se a palavra "literalmente" NÃO estiver presente na frase, retorne que não é aplicável ou peça para incluir a palavra. Mas para este exercício, assuma que o usuário quer saber sobre o contexto implícito ou explícito. Se não tiver a palavra, diga que não encontrou a palavra.
      2. Considere "correto" APENAS se a palavra estiver sendo usada em seu sentido denotativo (real, factual, ao pé da letra). Exemplo: "Eu literalmente escrevi isso" (se for verdade).
      3. Considere "incorreto" se estiver sendo usada como figura de linguagem, hipérbole, exagero, metáfora ou sentido conotativo para dar ênfase. Exemplo: "Estou literalmente morto de fome" (você não está morto).

      Responda APENAS com um objeto JSON válido (sem markdown, sem crases) neste formato:
      {
        "correct": boolean,
        "explanation": "string explicando o porquê, de forma educativa e clara para o usuário final."
      }
    `;

    const result = await model.generateContent(prompt);
    const response = await result.response;
    const text = response.text();
    
    // Clean up markdown code blocks if present
    const jsonStr = text.replace(/```json/g, '').replace(/```/g, '').trim();
    
    const jsonResponse = JSON.parse(jsonStr);

    res.json(jsonResponse);
  } catch (error) {
    console.error('Erro ao chamar Gemini:', error);
    res.status(500).json({ 
      error: 'Erro ao processar a solicitação.',
      details: error.message 
    });
  }
});

app.listen(port, () => {
  console.log(`Servidor rodando em http://localhost:${port}`);
});

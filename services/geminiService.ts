import { GoogleGenAI, Type } from "@google/genai";
import { Strategy } from '../types';

if (!process.env.API_KEY) {
    throw new Error("Variável de ambiente API_KEY não definida");
}

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

const strategySchema = {
    type: Type.OBJECT,
    properties: {
        strategyName: {
            type: Type.STRING,
            description: "Um nome criativo e descritivo para a estratégia de negociação.",
        },
        description: {
            type: Type.STRING,
            description: "Um resumo breve, de uma frase, da lógica central da estratégia."
        },
        entryConditions: {
            type: Type.OBJECT,
            properties: {
                call: {
                    type: Type.STRING,
                    description: "Condição clara e concisa para executar uma opção de CALL (compra)."
                },
                put: {
                    type: Type.STRING,
                    description: "Condição clara e concisa para executar uma opção de PUT (venda)."
                }
            },
            required: ['call', 'put']
        }
    },
    required: ['strategyName', 'description', 'entryConditions']
};

export async function generateTradingStrategy(asset: string, indicators: string[], timeframe: string, riskLevel: string): Promise<Strategy> {
    const prompt = `
        Aja como um analista de trading especialista, especializado em opções binárias de alta frequência.
        Sua tarefa é criar uma estratégia de negociação simples e clara.
        
        Parâmetros:
        - Ativo: ${asset}
        - Indicadores Técnicos: ${indicators.join(', ')}
        - Tempo Gráfico: ${timeframe}
        - Nível de Risco: ${riskLevel}

        Instruções:
        1.  Elabore uma estratégia de negociação baseada SOMENTE nos indicadores fornecidos.
        2.  Defina uma condição de entrada precisa para uma opção 'CALL' (compra).
        3.  Defina uma condição de entrada precisa para uma opção 'PUT' (venda).
        4.  As condições devem ser fáceis de entender para um trader iniciante.
        5.  Não adicione quaisquer isenções de responsabilidade ou avisos em sua resposta.
        6.  Forneça um nome criativo para a estratégia.
        7.  Forneça uma breve descrição da lógica da estratégia.
    `;

    try {
        const response = await ai.models.generateContent({
            model: "gemini-2.5-flash",
            contents: prompt,
            config: {
                responseMimeType: "application/json",
                responseSchema: strategySchema,
                temperature: 0.8,
            }
        });

        const jsonText = response.text.trim();
        const parsedJson = JSON.parse(jsonText);

        if (validateStrategy(parsedJson)) {
            return parsedJson as Strategy;
        } else {
            throw new Error("Recebido formato de estratégia inválido da IA.");
        }

    } catch (error) {
        console.error("Erro ao gerar estratégia da API Gemini:", error);
        throw new Error("Não foi possível gerar uma estratégia de negociação válida. O serviço de IA pode estar temporariamente indisponível.");
    }
}

// Basic validator to ensure the AI returns the expected structure
function validateStrategy(data: any): data is Strategy {
    return (
        data &&
        typeof data.strategyName === 'string' &&
        typeof data.description === 'string' &&
        typeof data.entryConditions === 'object' &&
        data.entryConditions !== null &&
        typeof data.entryConditions.call === 'string' &&
        typeof data.entryConditions.put === 'string'
    );
}
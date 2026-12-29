import type { NextApiRequest, NextApiResponse } from "next";

const names = ["Juan", "Jorge", "Martin", "Lucas", "Tomas", "Trinidad", "Javier", "Malcomn", "Rizz", "Gerardo", "Marta", "Carmen", "Carolina", "Gustavo", "Leandro"];
const surnames = ["Garcia", "Rodriguez", "Fernandez", "Lopez", "Martinez", "Pereira", "Esquivel", "Blanco", "Hernandez", "Marquez", "Fuentes"];

export function generateSuggestions () {
    const suggestions = [];
    for (let i = 0; i < 5; i++){
        const name = names[Math.floor(Math.random()*names.length)];
        const surname = surnames[Math.floor(Math.random()*surnames.length)];

        suggestions.push({
            id: crypto.randomUUID(),
            name: `${name} ${surname}`
        });
    }
    return suggestions

}

export default function handler(
    req: NextApiRequest,
    res: NextApiResponse
){
    if (req.method !== "GET") {
        return res.status(405).json({
            error: "Method not allowed"
        });
    }
    res.status(200).json(generateSuggestions());
}
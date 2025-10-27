import express, { Request, Response } from "express";

const app = express();
app.use(express.json());

app.post("/estacao", (req: Request, res: Response) => {
    const { mes } = req.body;

    if(!mes){
        return res.status(400).json({ error: "O campo 'mes' é obrigatório." });
    }

    const mesLower = mes.toLowerCase();

    let estacao: string;

    switch(mesLower) {
        case 'dezembro':
        case 'janeiro':
        case 'fevereiro':
            estacao = 'Verão';
            break;
        case 'março':
        case 'abril':
        case 'maio':
            estacao = 'Outono';
            break;
        case 'junho':
        case 'julho':
        case 'agosto':
            estacao = 'Inverno';
            break;
        case 'setembro':
        case 'outubro':
        case 'novembro':        
            estacao = 'Primavera';
            break;
        default:
            return res.status(400).json({ error: "Mês inválido" });
    }
    return res.json({ estacao });
});

app.listen(3000, () => {
  console.log("Servidor rodando na porta 3000");
});
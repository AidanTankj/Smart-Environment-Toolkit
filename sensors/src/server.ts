import express, { Request, Response } from 'express';
import bodyParser from 'body-parser';
import cors from 'cors';

const app = express();
const PORT = 5000;

// Middleware ?
app.use(bodyParser.json());
app.use(cors());

// Endpoint to receive temperature and later location 
app.post('/api/upload-data', (req: Request, res: Response) => {
    const { device_id, temperature, location, timestamp } = req.body;

    console.log('Data received:', { device_id, temperature, location, timestamp });
});

app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});

import 'dotenv/config';
import app from './src/app';
import { connectToDB } from './src/config/mongoose';

const PORT = process.env.PORT || 5000

app.listen(PORT, async () => {
    console.log(`Server is running on port ${PORT}`);
    await connectToDB()
})
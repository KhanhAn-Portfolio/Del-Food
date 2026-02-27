import mongoose from 'mongoose';
import 'dotenv/config';

const foodSchema = new mongoose.Schema({
    name: { type: String, required: true },
    description: { type: String, required: true },
    price: { type: Number, required: true },
    image: { type: String, required: true },
    category: { type: String, required: true }
});

const Food = mongoose.models.food || mongoose.model("food", foodSchema);

async function checkDB() {
    try {
        await mongoose.connect(process.env.MONGO_URI);
        const foods = await Food.find({});
        console.log("Database Food List:");
        foods.forEach(f => {
            console.log(`- Name: ${f.name}, Category: ${f.category}, Image: ${f.image}`);
        });
        process.exit(0);
    } catch (err) {
        console.error("DB Error:", err);
        process.exit(1);
    }
}

checkDB();

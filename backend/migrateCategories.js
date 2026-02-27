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

const categoryMap = {
    "Rolls": "Cuộn",
    "Deserts": "Tráng miệng",
    "Sandwich": "Bánh mì",
    "Cake": "Bánh ngọt",
    "Pure Veg": "Chay",
    "Pasta": "Mì Ý",
    "Noodles": "Mì"
};

async function migrateCategories() {
    try {
        await mongoose.connect(process.env.MONGO_URI);
        console.log("Connected to MongoDB for migration...");

        const foods = await Food.find({});
        let updatedCount = 0;

        for (const food of foods) {
            if (categoryMap[food.category]) {
                const oldCategory = food.category;
                food.category = categoryMap[food.category];
                await food.save();
                console.log(`Updated "${food.name}": ${oldCategory} -> ${food.category}`);
                updatedCount++;
            }
        }

        console.log(`Migration complete. Updated ${updatedCount} items.`);
        process.exit(0);
    } catch (err) {
        console.error("Migration Error:", err);
        process.exit(1);
    }
}

migrateCategories();

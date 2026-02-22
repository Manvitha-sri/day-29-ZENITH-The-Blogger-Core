import { MongoClient, ObjectId } from "mongodb";

const uri = process.env.MONGO_URI;
const client = new MongoClient(uri);

let db;

async function connectDB() {
  if (!db) {
    await client.connect();
    db = client.db();
  }
  return db;
}

export default async function handler(req, res) {
  const database = await connectDB();
  const collection = database.collection("posts");

  try {
    // GET ALL POSTS
    if (req.method === "GET") {
      const posts = await collection.find().sort({ createdAt: -1 }).toArray();
      return res.status(200).json(posts);
    }

    // CREATE POST
    if (req.method === "POST") {
      const { title, category, content } = req.body;

      const newPost = {
        title,
        category,
        content,
        createdAt: new Date()
      };

      const result = await collection.insertOne(newPost);
      return res.status(201).json(result);
    }

    // UPDATE POST
    if (req.method === "PATCH") {
      const { id } = req.query;
      const { title, category, content } = req.body;

      await collection.updateOne(
        { _id: new ObjectId(id) },
        { $set: { title, category, content } }
      );

      return res.status(200).json({ message: "Updated" });
    }

    // DELETE POST
    if (req.method === "DELETE") {
      const { id } = req.query;

      await collection.deleteOne({ _id: new ObjectId(id) });
      return res.status(200).json({ message: "Deleted" });
    }

  } catch (err) {
    res.status(500).json({ error: err.message });
  }
}
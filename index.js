const express = require('express');
const cors = require('cors');
const { MongoClient, ServerApiVersion, ObjectId } = require('mongodb');
const app = express();
const port = process.env.PORT || 3000;

//middleware
app.use(cors());
app.use(express.json());

const uri = "mongodb+srv://user:x3evcD5GryODiJVz@cluster0.ibrow0r.mongodb.net/?appName=Cluster0";

const client = new MongoClient(uri, {
    serverApi: {
        version: ServerApiVersion.v1,
        strict: true,
        deprecationErrors: true,
    }
});


app.get('/', (req, res) => {
    res.send("Server is running")
})

async function run() {
    try {
        await client.connect();

        const db = client.db('SmartDB');
        const productsCollectoin = db.collection('products');

        //Get All
        app.get('/products', async (req, res) => {
            const cursor = productsCollectoin.find();
            const result = await cursor.toArray();
            res.send(result);
        })
        //Get spasific
        app.get('/products/:id', async (req, res) => {
            const id = req.params.id;
            const quary = {_id:new ObjectId(id)}
            const result = await productsCollectoin.findOne(quary);
            res.send(result);
        })
        //Post
        app.post('/products', async (req, res) => {
            const newProduct = req.body;
            const result = await productsCollectoin.insertOne(newProduct);
            res.send(result);
        });
        //Patch
        app.patch('/products/:id', async (req, res) => {
            const id = req.params.id;
            console.log(id);
            const updatedProduct = req.body;
            const quary = { _id: new ObjectId(id) };
            const update = {
                $set: {
                    // updatedProduct
                    name: updatedProduct.name,
                    price: updatedProduct.price
                }
            }
            const result = await productsCollectoin.updateOne(quary, update)
            res.send(result)

        })
        //Delete
        app.delete('/products/:id', async (req, res) => {
            const id = req.params.id;
            const quary = { _id: new ObjectId(id) };
            const result = await productsCollectoin.deleteOne(quary);
            res.send(result);
        });

        await client.db("admin").command({ ping: 1 });
        console.log("Successfully connected to MongoDB!");
    } finally {
        // Ensures that the client will close when you finish/error
        // await client.close();
    }
}
run().catch(console.dir);

app.listen(port, () => {
    console.log("Server is runing on port : ", port);
})

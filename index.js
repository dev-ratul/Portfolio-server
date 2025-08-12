const express = require('express')
const app = express()
const port = 3000
const cors= require('cors')
require("dotenv").config();



// middleware
app.use(cors())
app.use(express.json())



const { MongoClient, ServerApiVersion, ObjectId } = require('mongodb');
// const uri = "mongodb+srv://Portfolio:pS2FUI8GdvWKdyA2@cluster0.dakbubs.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0";
const uri = `mongodb+srv://${process.env.DB_NAME}:${process.env.DB_PASS}@cluster0.dakbubs.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0`;

// Create a MongoClient with a MongoClientOptions object to set the Stable API version
const client = new MongoClient(uri, {
  serverApi: {
    version: ServerApiVersion.v1,
    strict: true,
    deprecationErrors: true,
  }
});

async function run() {
  try {

    const db= client.db('Portfolio')
    const projectCollection= db.collection('projects')
    const educationCollection= db.collection('educations')


    app.get('/projects', async (req, res)=>{
        const result= await projectCollection.find().toArray()
        res.send(result)
        
    })

    app.get('/educations', async (req, res)=>{
        const result= await educationCollection.find().toArray()
        res.send(result)
    })
    app.get('/projects/:id', async (req, res)=>{
        const {id}= req.params;
        const result= await projectCollection.findOne({_id : new ObjectId(id)})
        res.send(result)
        
    })


  
    console.log("Pinged your deployment. You successfully connected to MongoDB!");
  } finally {
    
  }
}
run().catch(console.dir);


app.get('/', (req, res) => {
  res.send('Hello World2!')
})

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`)
})

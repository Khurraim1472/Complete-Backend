const app=require('./src/app')
const connectDb=require('./db/db')
const dotenv=require('dotenv')

dotenv.config()

const PORT = process.env.PORT;

connectDb();
app.listen(PORT,()=>{
    console.log(`App is running on ${PORT}`);
    
})
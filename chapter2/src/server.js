import express from 'express';
import path, {dirname} from 'path';
import { fileURLToPath } from 'url';

const app = express();
const PORT = process.env.PORT || 5000;

//Find the filepath from the url of the current module
const __filename = fileURLToPath(import.meta.url)

// get directory name from file path
const __dirname = dirname(__filename)

//Middleware//
app.use(express.json())
// serves html file from the public directory 
// tells express to serve all files from folder as static assets
// any request for the css files will resolved to request to public directory
app.use(express.static(path.join(__dirname, '../public')))


app.get('/', (req,res)=>{
  res.sendFile(path.join(__dirname, 'public', 'index.html'))
})

app.listen(PORT, () => {
  console.log(`Server has started successfully on ${PORT}`);
});

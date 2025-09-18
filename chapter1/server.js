//the address of this server connected to network is 
// URL => http://localhost:3001
// ip address is 127.0.0.7 -3001

const express = require('express')
const app = express ()
const PORT =3001

let data =["John"]

//middleware
app.use(express.json())
// type 1 -- website endpoint (these endpoints are for sending back html and they typically comes
//                               when user enter url in browser)

// JSON.stringyfy()-- is javascript method to convert js object or value into json format sting
app.get('/', (req, res)=>{

 res.send(`<body style="background:pink;
                         color:blue;">
               <h1>DATA :</h1>
               ${JSON.stringify(data)}
               <a href="/dashboard">Dashboard</a>
             </body>`)
})

app.get('/dashboard', (req,res)=>{
  res.send(`<body>
    
    <h1>Dashboard</h1>
     <a href="/">Home</a>
    </body>`
  )
})

// type 2 -- Api enspoints (non visual)

// Method-CRUD => create(post), Read(get), Update(put), Delete(delete)

// Read (GET) - Retrieves a list of all data entries.
app.get('/api/data', (req,res)=>{
  console.log("you're getting data ")
  res.send(data)
})

// Create (POST) - Adds a new data entry.
app.post('/api/data', (req,res)=>{
//someone wants to create a user example (sign up with button)
// the user is click the signup button with entered thier credential
//  the browser of user wired and send network request to server to handle that action
const newEntry = req.body
console.log(newEntry)
data.push(newEntry.name)
 res.status(201).json({ message: "Data created successfully!", newData: newEntry });
});

// Update (PUT) - Modifies an existing data entry.
app.put('/api/data/:index', (req, res) => {
    const index = req.params.index;
    const updatedName = req.body.name;
    if (index >= 0 && index < data.length) {
        data[index] = updatedName;
        res.status(200).json({ message: "Data updated successfully!", updatedData: data });
    } else {
        res.status(404).json({ message: "Data not found" });
    }
});

// Delete (DELETE) - Removes a data entry.
app.delete('/api/data', (req,res)=>{
  data.pop()
  console.log("data sucessfully deleted")
  res.sendStatus(204)
})

 

app.listen(PORT, ()=> console.log(`Server is started in :${PORT}`))
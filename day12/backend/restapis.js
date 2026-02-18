import express, { json } from "express";

const app = express();

app.use(express.json());

let users = [
    {
        id : 1,
        name : "Murtaza"
    },

    {
        id : 2,
        name : "Alex"
    }
]

app.get("/users", (req, res) => {
    res.status(200).json(users);
})

app.get("/users/:id", (req, res) => {

    const id = parseInt(req.params.id);
    const user = users.find(u => u.id === id);

    if (!user){
        return res.status(404).json({message : "User Not found"});
    }
    res.json(user);
});

app.post("/users", (req, res) => {
    console.log(req.body)

    const {name} = req.body;

    const newUser = {id : users.length+1 , name : name};

    users.push(newUser);

    res.status(201).json(newUser);
});

app.put("/users/:id", (req, res) => {
    const id = parseInt(req.params.id);
    const {name} = req.body;

    const userIndex = users.findIndex(u => u.id === id);

    if(userIndex === -1){
        return res.status(404).json({
            message : "User Not Found"
        });
    }

    users[userIndex] = { id, name }

    res.status(200).json(user[userIndex]);
});


app.delete("/users/:id", (req, res) => {
    const id = parseInt(req.params.id);

    users = users.filter(user => user.id !== id);

    res.status(204).json({message: "User deleted successfully"})
});

app.listen(3000, () => {
    console.log("Server is runnig at port 3000");
})
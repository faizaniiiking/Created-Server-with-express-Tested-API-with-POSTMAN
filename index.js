const express = require("express")
const app = express()
const users = require("./MOCK_DATA (1).json")
app.use(express.urlencoded({extended : false}))
const fs = require("fs")



// will list all users as html 
app.get("/users",(req,res)=>{
    const html = `
    <ul>
    ${users.map((user)=> `<li>${user.name}</li>`).join("")}
    </ul>
    
    `
    res.send(html)

})

// will list all the users as json
app.get("/api/users",(req,res)=>{
    return res.json(users)
})

app.route("/api/users/:id")
.get((req, res) => {
    const id = Number(req.params.id);
    const user = users.find(user => user.id === id);
    if (!user) return res.status(404).json({ error: "User not found" });
    res.json(user);
})
.put((req, res) => {
    const id = Number(req.params.id);
    const index = users.findIndex(user => user.id === id);

    if (index === -1) {
        return res.status(404).json({ error: "User not found" });
    }

    users[index] = { ...req.body, id };

    fs.writeFile("./MOCK_DATA (1).json", JSON.stringify(users, null, 2), err => {
        if (err) return res.status(500).json({ error: err.message });
        res.json({ status: "success", user: users[index] });
    });
})
.patch((req, res) => {
    const id = Number(req.params.id);
    const index = users.findIndex(user => user.id === id);

    if (index === -1) {
        return res.status(404).json({ error: "User not found" });
    }

    users[index] = { ...users[index], ...req.body };

    fs.writeFile("./MOCK_DATA (1).json", JSON.stringify(users, null, 2), err => {
        if (err) return res.status(500).json({ error: err.message });
        res.json({ status: "success", user: users[index] });
    });
})
.delete((req, res) => {
    const id = Number(req.params.id);
    const index = users.findIndex(user => user.id === id);

    if (index === -1) {
        return res.status(404).json({ error: "User not found" });
    }

    const deletedUser = users.splice(index, 1);

    fs.writeFile("./MOCK_DATA (1).json", JSON.stringify(users, null, 2), err => {
        if (err) return res.status(500).json({ error: err.message });
        res.json({ status: "success", user: deletedUser[0] });
    });
});







app.post("/api/users",(req,res)=>{
    const body = req.body;
    console.log(body)
    users.push({...body, id: users.length + 1})
 fs.writeFile("./MOCK_DATA (1).json", JSON.stringify(users), (err) => {
    if (err) {
        return res.status(500).json({ status: "error", message: err.message });
    }
    return res.json({ status: "success" });
});



})






app.listen(8000,()=> console.log("server started"))





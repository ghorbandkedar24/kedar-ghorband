const express = require("express"); //express is a web application framework for Node.js that makes it easy to build APIs and web servers.
const router = express.Router(); // crate route(api) from express ,seprate route for easy to manage.
const User = require("./../models/User"); //This imports the User model from your models directory.



router.post("/register", async (req, res) => {      //its also small route,
  try {
    const { name, email, password, age, country, education } = req.body;
    const newUser = await User.create({ name, email, password, age, country, education });
    res.json(newUser); //async used for waitnig the data or  do other things while waiting (e.g., for a database or API to respond).
  } catch (error) {
    res.status(500).json({ error: "Error creating user" });
  }
});



// all data featch
router.get("/user", async (req, res) => {
  try {
    const user = await User.find();
    res.json(user);           //async used for waitnig the data or  do other things while waiting (e.g., for a database or API to respond).
  } catch (error) {
    res.status(500).json({ error: "Error Featching user" });
  }
});



// only age same data featch
router.get("/userage", async (req, res) => {
  try {
    const user = await User.find({ age: 10 });
    res.json(user);
  } catch (error) {
    res.status(500).json({ error: "Error Featching user" });
  }
});



//dynamically add the age in url and get data 
router.get('/userfilter', async (req, res) => {
  try {

    const { age } = req.query;
    const filter = {};

    if (age) {
      filter.age = Number(age);
    }
    const users = await User.find(filter);
    res.json(users);
  } 
  catch (error) {
    res.status(500).json({ error: "Error fetching user" });
  }
});



// udatae
router.put("/user/:id", async (req, res) => {
  try {
      const updatedUser = await User.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
    });
    res.json(updatedUser);
  } catch (error) {
    res.status(500).json({ error: "Error updating user" });
  }
});




router.delete("/user/:id", async (req, res) => {
  try {
    await User.findByIdAndDelete(req.params.id);
    res.json({ message: "User deleted successfully" });
  } catch (error) {
    res.status(500).json({ error: "Error deleting user" });
  }
});


module.exports = router;


// images and videos are store in local storage in your device
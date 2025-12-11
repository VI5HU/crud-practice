const express = require('express')
const mysql = require('mysql2')
const { faker } = require('@faker-js/faker');
const ejs = require('ejs')
const path = require('path')

const app = express();
app.set("view engine", "ejs")
app.set("views", path.join(__dirname, "/views"))
const connection = mysql.createConnection({
	host: 'localhost',
	user: 'root',
	database: 'my_database',
	password: 'cvr@123'
})
console.log("connection successful")

const user = () => (
	[
		faker.string.uuid(),
		faker.internet.email(),
		faker.internet.displayName(),
		faker.internet.password(),
	]
);

let users = []
for (let i = 0; i < 100; i++) {
	users.push(user())
}
// try {
// 	connection.query("insert into users values ?", [users], (err, res) => {
// 		console.log(res)
// 	})
// } catch (err) {
// 	console.error(err)
// }

app.get('/', (req, res) => {
	var count;
	try {
		connection.query("select count(*) from users", (err, result) => {
			let count = result[0]['count(*)']
			res.render("count.ejs", { count })
		})
	} catch (err) {
		console.error(err)
	}
	// res.render('users.ejs', { count })
	console.log(count);

});

app.get("/users", (req, res) => {
	try {
		connection.query("select * from users", (err, result) => {
			console.log(result)
			res.render("users.ejs", { result })
		})
	} catch (err) {
		console.error(err)
	}
})

app.get("/user/update/:id", (req, res) => {
	res.render('updateuser.ejs')
})

app.listen(8081, () => console.log('Listening on 8081'));

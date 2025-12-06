const { create } = require('domain');
const { access } = require('fs');
const jsonServer = require('json-server');
const jwt = require('jsonwebtoken');

const app = jsonServer.create();
const router = jsonServer.router('db.json');

const MOCKED_SECRET = "your-secret-key";

app.db = router.db;

app.use(jsonServer.bodyParser);

app.post('/auth/login', (req, res) => {
    const body = req.body;
    console.log({body})

    const user = app.db
        .get('users')
        .find({ email: body.email, password: body.password })
        .value();

    if (user) {
        const access_token = jwt.sign(
            { email: user.email, sub: user.id },
            MOCKED_SECRET,
            {expiresIn: '1h'}
        )

        res.status(201).jsonp({ access_token })
    } else [
        res.status(401).jsonp({ message: 'Not authorized' })
    ]

})

app.post('/auth/register', (req, res) => {
    const body = req.body;

    const users = app.get('users').value();
    const id = users.length ? Math.max(...users.map(user => user.id)) : 1;

    const newUser = {
        ...body,
        id: id + 1,
        avatar: null,
        createdAt: new Date().toISOString(),
    }
    app.get('users').push(newUser).write();

    return res.status(201).jsonp(newUser)

})

app.post('/users/avatar', (req, res) => {
    res.status(201).jsonp({ 
        "id": 1,
        "email": "adimin@teste.com",
        "name": "Admin DNC",
        "role": "ADMIN",
        "avatar": "image.jpg",
        "createdAt": "2023-01-01T00:00:00.000Z"
    })
})

app.use(router);
app.listen(3000);
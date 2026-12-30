
const app = require('./src/app');
const port = 3000;


app.listen(port, (err) => {
    if (!err) {
        console.log(`Server is running on http://localhost:${port}`);
        return;
    }
    console.error(`Error occurred while starting the server: ${err}`);
});
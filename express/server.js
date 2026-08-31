import express from 'express';


const app = express();
const port = 3000;

const router = express.Router();

app.use(express.json());

app.use((req, res, next) => {
    const timestamp = new Date().toISOString();
    console.log(`[${timestamp}] ${req.method} ${req.url}`);
    next();
});

let cars = [
  { id: 1, make: 'Toyota', model: 'Camry', year: 2020, price: 25000 },
  { id: 2, make: 'Honda', model: 'Civic', year: 2019, price: 20000 },
  { id: 3, make: 'Ford', model: 'Mustang', year: 2021, price: 35000 },
];

app.get('/', (req, res) => {
  res.send('I am API!');
});

router.get('/', (req, res) => {
    res.json(cars)
});

router.get('/:id', (req, res) => {
    const carId = parseInt(req.params.id);
    const car = cars.find(c => c.id === carId);
    if (car) {
        res.json(car);
    } else {
        res.status(404).json({ error: 'Car not found' });
    }
});

router.post('/', (req, res) => {
    const { make, model, year, price } = req.body;
    const newCar = {
        id: cars.length + 1,
        make,
        model,
        year,
        price
    };
    cars.push(newCar);
    res.status(201).json(newCar);
});

router.put('/:id', (req, res) => {
    const carId = parseInt(req.params.id);
    const car = cars.find(c => c.id === carId);
    if (!car) {
        return res.status(404).json({ error: 'Car not found' });
    }
    const { make, model, year, price } = req.body;
    car.make = make;
    car.model = model;
    car.year = year;
    car.price = price;
    res.json(car);
});

router.delete('/:id', (req, res) => {
    const carId = parseInt(req.params.id);
    const carIndex = cars.findIndex(c => c.id === carId);

    if (carIndex === -1) {
        return res.status(404).json({ error: 'Car not found' });
    }

    cars.splice(carIndex, 1);
    res.json({ message: 'Car deleted successfully' });
});

router.get('/:id', (req, res) => {
    const carId = parseInt(req.params.id);
    const car = cars.find(c => c.id === carId);
    if (car) {
        res.json(car);
    } else {
        res.status(404).json({ error: 'Car not found' });
    }
});

app.use('/api/v1/cars', router);

app.listen(port, () => {
  console.log(`Server is running on http://localhost:${port}`);
});
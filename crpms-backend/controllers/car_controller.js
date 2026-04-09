const Car = require('../models/Car');

const insertCar = async (req, res) => {
    try {

        const { plateNumber,type, model, Manufacturingyear,  driverPhone, MechanicName } = req.body;

        if(!plateNumber || !type || !model || !Manufacturingyear || !driverPhone || !MechanicName){
            return res.status(400).json({ message: 'All fields are required' });
        }

        const carIn = await Car.create({
            plateNumber, type, model, Manufacturingyear, driverPhone, MechanicName
        });

        res.status(201).json({ message: 'Car inserted successfully', car: carIn });

    } catch (error) {
        res.status(500).json({ message: 'Error inserting car', error });
    }


}
module.exports = {
    insertCar
};

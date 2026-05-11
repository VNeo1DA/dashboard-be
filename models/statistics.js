const mongoose = require('mongoose')

mongoose.set('strictQuery', false)

const url = process.env.MONGODB_URI

console.log('connecting to', url)

mongoose.connect(url)
  .then(result => {
    console.log('connected to MongoDB')
  })
  .catch(error => {
    console.log('error connecting to MongoDB:', error.message)
  })

const statisticSchema = new mongoose.Schema({
  region : String,
  details : {
    label: String,
    totalCases : Number,
    totalTests : Number,
    totalDeaths : Number,
    totalVaccinated : Number,
  }
})

statisticSchema.set('toJSON', {
  transform: (document, returnedObject) => {
    returnedObject.id = returnedObject._id.toString()
    delete returnedObject._id
    delete returnedObject.__v
  }
})

module.exports = mongoose.model('Statistic', statisticSchema)
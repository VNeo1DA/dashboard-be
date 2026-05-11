require('dotenv').config()
const express = require('express')

const Statistics = require('./models/statistics')
const morgan = require('morgan')
const cors = require('cors')

const app = express()
app.use(express.static('dist'))
app.use(express.json())
app.use(morgan('tiny'))
app.use(cors())

app.get('/api/statistics', (request, response) => {
  Statistics.find({}).then(stats => {
    response.json(stats)
  })
})

app.get('/api/statistics/:id', (request, response, next) => {
  Statistics.findById(request.params.id).then(statistic => {
    if (statistic) {
      response.json(statistic)
    } else {
      response.status(404).end()
    }
  }).catch(error => next(error))
})

const unknownEndpoint = (request, response) => {
  response.status(404).send({ error: 'unknown endpoint' })
}
app.use(unknownEndpoint)

const errorHandler = (error, request, response, next) => {
  console.error(error.message)

  if (error.name === 'CastError') {
    return response.status(400).send({ error: 'malformatted id' })
  } else if( error.name === 'ValidationError'){
    return response.status(400).json({ error: error.message})
  }

  next(error)
}

app.use(errorHandler)

const PORT = process.env.PORT
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`)
})
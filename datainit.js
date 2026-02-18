import dotenv from 'dotenv'
dotenv.config()
const mongoose = require('mongoose')
const SurveyQuestionBankModel = require('./Models/SurveyQuestion')
const dataSurvey = require('./surveyquestiondata')
const userModel = require('./Models/UserModel')

mongoose.connect(process.env.mongo_uri).then(()=>{
    console.log('connected to the db')
}).catch((err)=>{
    console.log(err.message)
})

 SurveyQuestionBankModel.insertMany(dataSurvey).then(()=>{
    console.log("data saved bhayo")
}).catch((err)=>{
    console.log(err.message ,'is the messge')
})

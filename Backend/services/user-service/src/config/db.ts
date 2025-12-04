import mongoose from 'mongoose'

async function connectDB() {
    try {
        await mongoose.connect('mongodb://127.0.0.1:27017/task_tracker_users?directConnection=true&serverSelectionTimeoutMS=2000&appName=mongosh+2.3.0')
        console.log('DB connected')
    } catch (err) {
        console.log('mongodb connection error:', err)
    }
}

export default connectDB 
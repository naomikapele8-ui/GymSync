// imports
import mongoose, {Schema, model} from "mongoose";

// create shema
const workoutSchema = new Schema({
    title: {
        type: mongoose.Schema.Types.String,
        required: true
    },
    reps: {
        type: mongoose.Schema.Types.Number,
        required: true
    },
    sets: {
        type: mongoose.Schema.Types.Number,
        required: true
    },
    load: {
        type: mongoose.Schema.Types.String,
        required: false
    },
    user_id: {
        type: mongoose.Schema.Types.String,
        required: true
    }
}, {
    timestamps: true
});

// create model
const Workout = model("Workout", workoutSchema);

// export model
export default Workout;
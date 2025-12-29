import mongoose from 'mongoose '

const toDoSchema = new mongoose.Schema(
  {
    content: {
      type: String,
      require: true
    },
    complete: {
      type: Boolean,
      default: false
    },
    createdBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User'
    },

    subToDos: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'SubToDo'
      }
    ]
  },
  { timeStamps: true }
)

export const ToDo = mongoose.model('ToDo', toDoSchema)

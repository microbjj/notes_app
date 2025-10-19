const chalk = require('chalk')
const Note = require('./models/note')

async function addNote(title, owner) {
    await Note.create({title, owner})
    console.log(chalk.greenBright.inverse('Note was added.'))
}

async function getNotes() {
    return Note.find()
}

async function removeNotes(remove_id, owner) {
    const result = await Note.deleteOne({ _id:remove_id, owner })

    if (result.matchedCount === 0) {
        throw new Error('No note to delete')
    }

    console.log(chalk.greenBright.inverse(`Note ${remove_id} has been deleted.`))
}

async function updateNotes(noteData, owner) {
    const result = await Note.updateOne(
        { _id: noteData.id, owner },
        { title: noteData.title }
    )

    if (result.matchedCount === 0) {
        throw new Error('No note to edit')
    }
    console.log(chalk.greenBright.inverse('Note title updated.'))
}

module.exports = {
    addNote, getNotes, removeNotes, updateNotes
}
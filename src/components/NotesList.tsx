import { Component } from 'react';
import NoteCard from './NoteCard';
import type { Note } from '../types';

interface NotesListProps {
  notes: Note[];
  onDelete: (id: number) => void;
  isLoading?: boolean;
}

/** Компонент списка заметок, отображающий все загруженные заметки в виде карточек. */
class NotesList extends Component<NotesListProps> {
  render() {
    const { notes, onDelete, isLoading } = this.props;

    if (notes.length === 0) {
      return (
        <div className="notes-list-empty">
          Заметок пока нет. Добавьте первую заметку!
        </div>
      );
    }

    return (
      <div className="notes-list">
        {notes.map((note) => (
          <NoteCard
            key={note.id}
            note={note}
            onDelete={onDelete}
            isLoading={isLoading}
          />
        ))}
      </div>
    );
  }
}

export default NotesList;

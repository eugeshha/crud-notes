import { Component } from 'react';

interface NoteCardProps {
  note: {
    id: number;
    content: string;
  };
  onDelete: (id: number) => void;
  isLoading?: boolean;
}

/** Компонент карточки одной заметки с текстом и кнопкой удаления. */
class NoteCard extends Component<NoteCardProps> {
  handleDelete = () => {
    const { note, onDelete, isLoading } = this.props;
    if (!isLoading) {
      onDelete(note.id);
    }
  };

  render() {
    const { note } = this.props;

    return (
      <div className="note-card">
        <button
          className="note-card-delete"
          onClick={this.handleDelete}
          disabled={this.props.isLoading}
        >
          ✕
        </button>
        <div className="note-card-content">{note.content}</div>
      </div>
    );
  }
}

export default NoteCard;

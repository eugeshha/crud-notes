import { Component } from 'react';
import type { FormEvent, ChangeEvent } from 'react';

interface NotesFormProps {
  onAdd: (content: string) => void;
  isLoading?: boolean;
}

interface NotesFormState {
  content: string;
}

/** Компонент формы для добавления новой заметки с текстовым полем и кнопкой отправки. */
class NotesForm extends Component<NotesFormProps, NotesFormState> {
  constructor(props: NotesFormProps) {
    super(props);
    this.state = {
      content: '',
    };
  }

  handleChange = (e: ChangeEvent<HTMLTextAreaElement>) => {
    this.setState({ content: e.target.value });
  };

  handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const { content } = this.state;
    const { onAdd } = this.props;

    if (content.trim()) {
      onAdd(content.trim());
      this.setState({ content: '' });
    }
  };

  render() {
    const { content } = this.state;
    const { isLoading } = this.props;

    return (
      <form className="notes-form" onSubmit={this.handleSubmit}>
        <label htmlFor="new-note" className="notes-form-label">New Note</label>
        <textarea
          id="new-note"
          className="notes-form-input"
          value={content}
          onChange={this.handleChange}
          placeholder="Введите текст заметки..."
          disabled={isLoading}
        />
        <button
          type="submit"
          className="notes-form-submit"
          disabled={isLoading || !content.trim()}
        >
          ▶
        </button>
      </form>
    );
  }
}

export default NotesForm;

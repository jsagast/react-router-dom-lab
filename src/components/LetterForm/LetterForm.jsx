
import { useState } from 'react';
import { useNavigate } from 'react-router';

const initialState = {
  mailboxId: '',
  recipient: '',
  message:''
};

const LetterForm = (props) => {
  const [formData, setFormData] = useState(initialState);
  const navigate = useNavigate();

  const handleSubmit = (event) => {
    event.preventDefault();
    props.addLetter(formData);
    setFormData(initialState);
    navigate('/mailboxes')
  };

  const handleChange = ({ target }) =>{ //destructuring the event
    setFormData({ ...formData, [target.name]: target.value });
  };

  return (
    <main>
      <h2>New Letter</h2>
      <form onSubmit={handleSubmit}>
        <label htmlFor="mailboxId">Select a Mailbox</label>
        <select
            id="mailboxId"
            name="mailboxId"
            value={formData.mailboxId}
            onChange={handleChange}
        >
          <option value="" disabled>
            Select a mailbox
          </option>

          {props.mailboxes.map((mailbox) => (
            <option key={mailbox._id} value={mailbox._id}>
              Mailbox {mailbox._id}
            </option>
          ))}
        </select>
        <label htmlFor="recipient">Recipient</label>
        <input
          type="text"
          id="recipient"
          name="recipient"
          value={formData.recipient}
          onChange={handleChange}
        />
        <label htmlFor="message">Message</label>
        <textarea
        id="message"
        name="message"
        value={formData.message}
        onChange={handleChange}
        rows="3"  
        />
        <button type="submit">Submit</button>
      </form>
    </main>
  );
};

export default LetterForm;

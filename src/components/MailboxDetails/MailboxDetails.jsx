import { useParams } from "react-router";

const MailboxDetails = (props) => {

    const { mailboxId } = useParams();

    const selectedBox = props.mailboxes.find(
        (mailbox) => mailbox._id === Number(mailboxId)
    );

    const selectedLetters=props.letters.filter(
      (letter)=> letter.mailboxId===mailboxId
    );

  return (
    <>
      <h1>Mailbox {selectedBox._id}</h1>
      <h2>Details</h2>
        <p>Boxholder:{selectedBox.boxOwner}</p>
        <p>Box Size: {selectedBox.boxSize}</p>
      <h2>Letters</h2>
      {selectedLetters.map((letter) =>
        letter.message ? (
          <p key={letter._id}>{letter.message}</p>
        ) : null
      )}
    </>
  );
};

export default MailboxDetails;

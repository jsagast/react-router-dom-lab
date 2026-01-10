import { useParams } from "react-router";

const MailboxDetails = (props) => {

    const { mailboxId } = useParams();
    const selectedBox = props.mailboxes.find(
        (mailbox) => mailbox._id === Number(mailboxId)
    );

  return (
    <>
      <h1>Mailbox {selectedBox._id}</h1>
      <dl>
        <dt>Boxholder:</dt>
        <dd>{selectedBox.boxOwner}</dd>
        <dt>Box Size:</dt>
        <dd>{selectedBox.boxSize}</dd>
      </dl>
    </>
  );
};

export default MailboxDetails;

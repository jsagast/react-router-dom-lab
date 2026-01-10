import NavBar from "./components/NavBar/NavBar";
import MailboxList from "./components/MailboxList/MailboxList";
import MailboxDetails from "./components/MailboxDetails/MailboxDetails";
import MailboxForm from "./components/MailboxForm/MailboxForm";

import { Route, Routes } from 'react-router';
import { useState } from "react";


const App = () => {

  const [mailboxes,setMailboxes]=useState([
    {  _id: 1,
    boxSize: 'Small',
    boxOwner: 'Alex'}
  ]
  )

  const addMailbox = (newMailboxData) => {
    newMailboxData._id = mailboxes.length + 1;
    setMailboxes([...mailboxes, newMailboxData]);
  };


  return (
    <>
      <NavBar />
      <Routes>
        <Route path='/' element={<main><h1>Post Office</h1></main>} />
        <Route path="/mailboxes" element={<MailboxList mailboxes={mailboxes} />} />
        <Route path="/new-mailbox" element={<MailboxForm addMailbox={addMailbox} />}/>
        <Route path="/mailboxes/:mailboxId"element={<MailboxDetails mailboxes={mailboxes} />}/>
        <Route path="*" element={<h2>Mailbox Not Found!</h2>} /> 
      </Routes>
    </>
  )
};

export default App;

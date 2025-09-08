import React, { useState } from "react";
import { Card, ListGroup, Button, Form, Image } from "react-bootstrap";
import { FaTimes } from "react-icons/fa";

// Dummy podaci za kontakte i poruke
const contacts = [
  { id: 1, name: "Petar Petrović", avatar: "https://i.pravatar.cc/50?img=1" },
  { id: 2, name: "Jovan Jovanović", avatar: "https://i.pravatar.cc/50?img=2" },
  { id: 3, name: "Milan Mikić", avatar: "https://i.pravatar.cc/50?img=3" },
];

const dummyMessages: Record<number, { from: string; text: string }[]> = {
  1: [
    { from: "Petar Petrović", text: "Zdravo, kako ide projekat?" },
    { from: "Ja", text: "Odlično, hvala na pitanju! 😊" },
  ],
  2: [
    { from: "Jovan Jovanović", text: "Jesi li pogledao moj zahtev?" },
    { from: "Ja", text: "Jesam, javljam ti sutra." },
  ],
  3: [{ from: "Milan Mikić", text: "Vidimo se na sastanku." }],
};

const ChatWindow: React.FC = () => {
  const [open, setOpen] = useState(false);
  const [activeContact, setActiveContact] = useState<number | null>(null);
  const [messages, setMessages] = useState<typeof dummyMessages>(dummyMessages);
  const [input, setInput] = useState("");

  const handleSend = () => {
    if (activeContact && input.trim()) {
      const newMessage = { from: "Ja", text: input.trim() };
      setMessages({
        ...messages,
        [activeContact]: [...messages[activeContact], newMessage],
      });
      setInput("");
    }
  };

  return (
    <div>
      {/* Dugme za otvaranje/zatvaranje chata */}
      <Button
        variant="primary"
        className="position-fixed bottom-0 end-0 m-4 rounded-circle p-3 shadow"
        onClick={() => setOpen(!open)}
      >
        💬
      </Button>

      {/* Chat panel */}
      {open && (
        <Card
          className="position-fixed bottom-0 end-0 m-4 shadow-lg"
          style={{ width: "380px", height: activeContact ? "500px" : "400px" }}
        >
          <Card.Header className="d-flex justify-content-between align-items-center bg-primary text-white">
            {activeContact ? (
              <>
                <div className="d-flex align-items-center">
                  <Image
                    src={contacts.find((c) => c.id === activeContact)?.avatar}
                    roundedCircle
                    width={40}
                    height={40}
                    className="me-2"
                  />
                  <span>{contacts.find((c) => c.id === activeContact)?.name}</span>
                </div>
                <FaTimes
                  role="button"
                  onClick={() => setActiveContact(null)}
                  className="cursor-pointer"
                />
              </>
            ) : (
              <>
                <span>💬 Recent Chats</span>
                <FaTimes role="button" onClick={() => setOpen(false)} />
              </>
            )}
          </Card.Header>

          <Card.Body className="p-0 d-flex flex-column">
            {!activeContact ? (
              // Lista kontakata
              <ListGroup variant="flush">
                {contacts.map((c) => (
                  <ListGroup.Item
                    key={c.id}
                    action
                    onClick={() => setActiveContact(c.id)}
                    className="d-flex align-items-center"
                  >
                    <Image
                      src={c.avatar}
                      roundedCircle
                      width={40}
                      height={40}
                      className="me-3"
                    />
                    <span>{c.name}</span>
                  </ListGroup.Item>
                ))}
              </ListGroup>
            ) : (
              // Chat sa kontaktom
              <>
                <div
                  className="flex-grow-1 p-3 overflow-auto"
                  style={{ backgroundColor: "#f7f7f7" }}
                >
                  {messages[activeContact]?.map((msg, i) => (
                    <div
                      key={i}
                      className={`mb-2 d-flex ${
                        msg.from === "Ja" ? "justify-content-end" : "justify-content-start"
                      }`}
                    >
                      <div
                        className={`p-2 rounded ${
                          msg.from === "Ja"
                            ? "bg-primary text-white"
                            : "bg-light border"
                        }`}
                        style={{ maxWidth: "70%" }}
                      >
                        <strong>{msg.from}: </strong> {msg.text}
                      </div>
                    </div>
                  ))}
                </div>
                <div className="p-2 border-top">
                  <Form
                    onSubmit={(e) => {
                      e.preventDefault();
                      handleSend();
                    }}
                  >
                    <div className="d-flex">
                      <Form.Control
                        type="text"
                        placeholder="Type a message..."
                        value={input}
                        onChange={(e) => setInput(e.target.value)}
                        className="me-2"
                      />
                      <Button onClick={handleSend}>Send</Button>
                    </div>
                  </Form>
                </div>
              </>
            )}
          </Card.Body>
        </Card>
      )}
    </div>
  );
};

export default ChatWindow;

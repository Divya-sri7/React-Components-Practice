import { useState } from "react";
import Header from "./components/Header";
import Footer from "./components/Footer";
import Card from "./components/Card";
import Button from "./components/Button";
import Form from "./components/Form";

function App() {
  const [count, setCount] = useState(0);

  const cards = [
    {
      title: "React Props",
      description:
        "Props are used to pass data from parent components to child components."
    },
    {
      title: "React State",
      description:
        "State stores data inside a component and updates the UI dynamically."
    },
    {
      title: "Reusable Components",
      description:
        "Reusable components help write clean, maintainable React applications."
    }
  ];

  return (
    <>
      <Header />

      <div style={{ padding: "20px" }}>
        <Button
          text="Increase Count"
          onClick={() => setCount(count + 1)}
        />

        <h2>Button Click Count: {count}</h2>

        {cards.map((card, index) => (
          <Card
            key={index}
            title={card.title}
            description={card.description}
          />
        ))}

        <Form />
      </div>

      <Footer />
    </>
  );
}

export default App;
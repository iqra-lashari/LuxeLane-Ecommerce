
import { useState } from "react";
import { Link } from "react-router-dom";
import { ChevronDown } from "lucide-react";
import "../App.css";

const faqData = [
  {
    category: "Orders",
    questions: [
      {
        question: "How can I place an order?",
        answer: "Browse our collection, select your favorite products, and add them to your shopping cart. Proceed to checkout to complete your order."
      },
      {
        question: "Can I modify or cancel my order?",
        answer: "Please contact our support team as soon as possible if you need to modify or cancel an order."
      }
    ]
  },
  {
    category: "Shipping & Delivery",
    questions: [
      {
        question: "Do you offer free shipping?",
        answer: "Yes! Free shipping is available on orders over $99."
      },
      {
        question: "How long does delivery take?",
        answer: "Delivery times depend on your location and shipping method. Your estimated delivery time will be provided during checkout."
      },
      {
        question: "Can I track my order?",
        answer: "Order tracking information will be shared once your order has been dispatched."
      }
    ]
  },
  {
    category: "Returns & Refunds",
    questions: [
      {
        question: "What is your return policy?",
        answer: "We offer returns within 30 days, subject to our return conditions."
      },
      {
        question: "How will I receive my refund?",
        answer: "Refund arrangements will be confirmed by our support team after your return is reviewed."
      }
    ]
  },
  {
    category: "Payments",
    questions: [
      {
        question: "Which payment methods do you accept?",
        answer: "Available payment methods will be displayed during checkout."
      },
      {
        question: "Is my payment information secure?",
        answer: "We aim to protect customer information using secure payment processing."
      }
    ]
  }
];

function FAQ() {
  const [activeQuestion, setActiveQuestion] = useState(null);

  return (
    <main className="faq-page">

      <div className="faq-heading">
        <span>WE ARE HERE TO HELP</span>
        <h1>Frequently Asked Questions</h1>
        <p>Find answers to common questions about shopping with LuxeLane.</p>
      </div>

      <div className="faq-content">

        {faqData.map((section, index) => (
          <section className="faq-category" key={section.category}>
            <h2>{section.category}</h2>

            {section.questions.map((item, questionIndex) => {
              const questionId = `${index}-${questionIndex}`;

              return (
                <div className="faq-item" key={questionId}>
                  <button
                    className="faq-question"
                    onClick={() =>
                      setActiveQuestion(
                        activeQuestion === questionId ? null : questionId
                      )
                    }
                    aria-expanded={activeQuestion === questionId}
                  >
                    {item.question}
                    <ChevronDown
                      className={activeQuestion === questionId ? "rotate" : ""}
                      size={20}
                    />
                  </button>

                  {activeQuestion === questionId && (
                    <p className="faq-answer">{item.answer}</p>
                  )}
                </div>
              );
            })}
          </section>
        ))}

      </div>

      <div className="faq-contact">
        <h2>Still Have Questions?</h2>
        <p>Our support team is here to help you.</p>
       <a href="/#contact">Contact Us</a>
      </div>

      <div className="faq-back">
        <Link to="/">← Back to Home</Link>
      </div>

    </main>
  );
}

export default FAQ;

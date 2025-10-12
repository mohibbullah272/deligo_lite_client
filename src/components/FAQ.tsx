import {
    Accordion,
    AccordionContent,
    AccordionItem,
    AccordionTrigger,
  } from "@/components/ui/accordion";
  
  interface FaqItem {
    id: string;
    question: string;
    answer: string;
  }
  
  interface Faq1Props {
    heading?: string;
    items?: FaqItem[];
  }
  
  const Faq = ({
    heading = "Frequently asked questions",
    items = [
      {
        id: "faq-1",
        question: "How fast is food delivery with Deligo Lite?",
        answer: "Most food deliveries arrive within 30 minutes. We use real-time tracking and optimized routes to ensure your food reaches you hot and fresh as quickly as possible."
      },
      {
        id: "faq-2",
        question: "What's the average wait time for a ride?",
        answer: "Rides typically arrive within 5-7 minutes in urban areas. You can track your driver's location in real-time and receive accurate arrival estimates before booking."
      },
      {
        id: "faq-3",
        question: "Can I use the same account for both food delivery and rides?",
        answer: "Yes! Your Deligo Lite account works seamlessly for both services. You can switch between food delivery and ride booking with a single tap, using the same payment methods and preferences."
      },
      {
        id: "faq-4",
        question: "How do you ensure driver and delivery partner safety?",
        answer: "All our drivers and delivery partners undergo thorough background checks, vehicle inspections, and safety training. We also provide 24/7 support and real-time tracking for every trip and delivery."
      },
      {
        id: "faq-5",
        question: "What payment methods do you accept?",
        answer: "We accept credit/debit cards, digital wallets, and cash payments. All payment information is securely encrypted and you can save preferred payment methods for faster checkout."
      },
      {
        id: "faq-6",
        question: "Is there a minimum order value for food delivery?",
        answer: "Minimum order values vary by restaurant, but most establishments require a minimum of $10-15. You'll see the specific minimum when browsing each restaurant's menu."
      },
      {
        id: "faq-7",
        question: "How does surge pricing work for rides?",
        answer: "Surge pricing may apply during peak hours, bad weather, or high demand periods to ensure ride availability. You'll always see the final price and any surge multiplier before confirming your ride booking."
      }
    ]
  }: Faq1Props) => {
    return (
      <section className="py-32">
        <div className="container max-w-3xl mx-auto">
          <h1 className="mb-4 text-3xl font-semibold md:mb-11 md:text-4xl">
            {heading}
          </h1>
          <Accordion type="single" collapsible>
            {items.map((item, index) => (
              <AccordionItem key={index} value={`item-${index}`}>
                <AccordionTrigger className="font-semibold hover:no-underline">
                  {item.question}
                </AccordionTrigger>
                <AccordionContent className="text-muted-foreground">
                  {item.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </section>
    );
  };
  
  export { Faq };
  
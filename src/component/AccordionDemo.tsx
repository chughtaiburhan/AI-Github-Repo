import AccordionItem from "./Accordion";

const AccordionDemo = () => (
  <div className="w-full space-y-2">
    <AccordionItem title="Dashboard">
      Main overview and performance metrics.
    </AccordionItem>
    <AccordionItem title="Code Analytics">
      Detailed code analysis reports and suggestions.
    </AccordionItem>
    <AccordionItem title="SEO Score">
      Reports on search engine optimization metrics.
    </AccordionItem>
    <AccordionItem title="Settings">
      Application settings and configurations.
    </AccordionItem>
  </div>
);
export default AccordionDemo;
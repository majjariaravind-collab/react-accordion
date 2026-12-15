function AccordionItem({question,answer,isOpen,onToggle}){
  return(
    <div>
      <button onClick={onToggle}>{question}</button>
      {isOpen && (<p>{answer}</p>)}
    </div>

  );

}
export default AccordionItem;
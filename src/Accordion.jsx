import {useState} from 'react';
import AccordionItem from './AccordionItem';

function Accordion(){
  const [openIndex,setOpenIndex] = useState('null');
  const questions =[
    {
      question:'What is React?',
      answer:'React is a JavaScript library used to build user interfaces.'
    },
    {
      question:'What is useState?',
      answer:'useState is a React Hook used to manage state.'
    },
    {
      question:'What is Props?',
      answer:'Props are used to pass data from parent to child components.'
    },
    {
      question:'What is useEffect?',
      answer:'JSX allows us to write HTML-like code inside JavaScript.'
    }
  ];

  function toggleQuestion(index){
    if(openIndex === index){
      setOpenIndex(null);
    }else{
      setOpenIndex(index);
    }
}

return(
  <div>
    <h1>React Accordion</h1>
    {
      questions.map((item,index)=>{
        return(
          <AccordionItem key={index} question={item.question} answer={item.answer} isOpen={openIndex === index} onToggle={()=>toggleQuestion(index)}  />
        );

      })
    }
  </div>
);
}
export default Accordion;
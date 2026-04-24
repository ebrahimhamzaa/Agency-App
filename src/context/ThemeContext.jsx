import { createContext, useEffect, useState } from "react";


export const ThemeContext = createContext();

export function ThemeProvider({ children }) {
  const [theme, setTheme] = useState('light');

 
useEffect(() => {
       
    const savedTheme = localStorage.getItem('theme');
    if(savedTheme){
        setTheme(savedTheme)
    }
    
    // else{
    //       // system preference
    //     const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
    //     console.log(prefersDark  ,"hema");
        
    //     setTheme(prefersDark ? 'dark' : 'light');
        
    // }
    

} , [])

useEffect(()=> {
 
    
    const root = document.documentElement;
       if(theme ===  'dark'){
        root.classList.add('dark');
       } else{
        root.classList.remove('dark')
       } 
       localStorage.setItem('theme' , theme);     
     

} , [theme])

 




  const toggleTheme = () => {
    setTheme((prevTheme) => (prevTheme === 'light' ? 'dark' : 'light'));

    
  };

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
}


import React,{useState,createContext} from 'react'
export const Datacontext=createContext(null);
export const Dataprovider=({children})=>{
    const [isopen,setIopen]=useState(false);
    const [issearch,setsearch]=useState(false);
    const [isring,setIsring]=useState(false);
    const [isheart,setIheart]=useState(false);
    const  [iscart,setIcart]=useState(false);
    
    const toggle=()=>{
        setIopen(!isopen);
    }
    const toggles=()=>{
        setsearch(!issearch);
    }
    const change=()=>{
      setIsring(!isring);
    }
    const heart=()=>{
      setIheart(!isheart);
    }
    const showcart=()=>{
      setIcart(!iscart);
    }
    const [isAuth, setIsAuth] = useState(false);
  const toggleAuth = () => setIsAuth(!isAuth);

  return (
    <div>
      
      <Datacontext.Provider value={{toggle,isopen,issearch,toggles,setsearch,change,isring,isheart,heart,iscart,showcart,isAuth,toggleAuth}}>
        {children}
      </Datacontext.Provider>
    </div>
  )
}


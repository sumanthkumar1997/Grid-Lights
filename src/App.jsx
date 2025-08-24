import { useEffect, useRef, useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

const gridArr = [[0,0,0,0,0], [0,0,0,0,0], [0,0,0,0,0], [0,0,0,0,0], [0,0,0,0,0]];

const gridRows = 5;

function App() {

  const [gridEl, setGridEl] = useState(gridArr);
  const row = useRef(null);
  const col = useRef(null);
  const adjRows = useRef([]);
  const adjCols = useRef([]);

  useEffect(()=>{




  }, []);

  const getAdjacentRows = () => {
    adjRows.current = [];

    if( (row.current - 1 ) >= 0 ){
      adjRows.current.push([row.current - 1,col.current]);
    }

    if((row.current + 1 ) < gridRows){
      adjRows.current.push([row.current + 1, col.current]);
    }


    }

  const getAdjacentCols = () => {
    adjCols.current = [];

    if( (col.current - 1 ) >= 0 ){
      adjCols.current.push([ row.current, col.current - 1]);
    }

    if((col.current + 1 ) < gridRows){
      adjCols.current.push([row.current, col.current + 1]);
    }
    

    }

    const updateGridElements = () => {

      const updatedGrid = [...gridEl];
      console.log(updatedGrid);

      updatedGrid[row.current][col.current] =  !(updatedGrid[row.current][col.current])

      adjRows.current.map((item)=>{
        updatedGrid[item[0]][item[1]] =  !(updatedGrid[item[0]][item[1]])
      });

      adjCols.current.map((item)=>{
        updatedGrid[item[0]][item[1]] =  !(updatedGrid[item[0]][item[1]])
      });

      setGridEl(updatedGrid);
      console.log(updatedGrid);
    }



  const onCellClick = (selRow, selCol) => {
    row.current = selRow;
    col.current = selCol;
     console.log(selRow, selCol);
    getAdjacentRows();
    getAdjacentCols();

    updateGridElements();

  }

  return (
    <>
      <div>

       
          {/* <img src={viteLogo} className="logo" alt="Vite logo" />
       
          <img src={reactLogo} className="logo react" alt="React logo" /> */}
      </div>
      <div className="card">
        {gridEl.map((item, rowIndex)=>(

          <div>
            {item.map((cell, colIndex)=>(
              
              <span onClick={()=>onCellClick(rowIndex, colIndex)}>  {(cell) ? <img src={viteLogo} className="logo" alt="Vite logo" key={colIndex}/>: <img src={reactLogo} className="logo react" alt="React logo" />} </span>
              
            ))
            }
          </div>
        ))}
       
      </div>
      
    </>
  )
}

export default App

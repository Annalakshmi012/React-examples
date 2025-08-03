import UserList from "./Compenets/API"
import Pagination from "./Compenets/Pagination"
import SearchFilter from "./Compenets/Search"
import Tabs from "./Compenets/Tabs"
import TaskManager from "./Compenets/TaskManager"
import TodoApp from "./Compenets/ToDoApp"
import ToggleFile from "./Compenets/ToggleFile"

function App() {
  

  return (
    <>
   <TodoApp/>
   <SearchFilter/>
   <UserList />
   <Tabs/>
   <Pagination/> 
   <TaskManager/>
    </>
  )
}

export default App

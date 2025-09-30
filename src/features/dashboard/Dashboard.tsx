import MultiselectShared from "../../app/shared/components/Multiselect_shared"
import { Quotes } from "../quotes/Quotes"

export const Dashboard = () => (
  <div className="App">
    <header className="App-header">
      <MultiselectShared
        options={[
          { title: "The Shawshank Redemption", year: 1994 },
          { title: "The Godfather", year: 1972 },
          { title: "The Godfather: Part II", year: 1974 },
        ]}
      />
      <Quotes />
    </header>
  </div>
)

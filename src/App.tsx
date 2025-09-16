import React from "react";
import FancyMultiSelect, { Option } from "./components/MultiDropDown/MultiDropDown";

const App: React.FC = () => {
  const options: Option[] = [
    { label: "Education 🎓", value: "education" },
    { label: "Yeeeah, science! 🚙", value: "science" },
    { label: "Art 🎨", value: "art" },
    { label: "Sport ⚽", value: "sport" },
    { label: "Games 🎮", value: "games" },
    { label: "Health 🏥", value: "health" },
  ];

  return (
    <div style={{ padding: "40px" }}>
      <h2>Lobox Assignment - Multi Select Drop Down</h2>
      <FancyMultiSelect
        options={options}
      />
    </div>
  );
};

export default App;
